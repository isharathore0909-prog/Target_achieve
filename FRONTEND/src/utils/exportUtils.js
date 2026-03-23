import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Helper to clean strings for PDF (removes non-ASCII characters like Hindi)
 * Required because jsPDF standard fonts don't support UTF-8/Hindi without custom fonts.
 */
const cleanForPDF = (str) => {
    if (!str) return 'N/A';
    // Remove characters outside the standard ASCII range and parentheses containing Hindi
    // This removes phrases like "(कृषि विभाग)" while keeping "Agriculture Department"
    return str
        .replace(/\([^\)]*[\u0900-\u097F]+[^\)]*\)/g, '')
        .replace(/[^\x00-\x7F]+/g, '')
        .trim();
};

/**
 * Excel export using ExcelJS
 */
export const downloadExcel = async (filteredDistricts, filteredDepartments) => {
    try {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('District Target Report');

        const columns = [{ header: 'DISTRICT', key: 'district', width: 25 }];
        filteredDepartments.forEach(dept => {
            columns.push(
                { header: dept.name, key: `t_${dept.id}`, width: 15 },
                { header: '', key: `a_${dept.id}`, width: 15 }
            );
        });
        worksheet.columns = columns;

        const row1 = ['DISTRICT'];
        const row2 = [''];
        filteredDepartments.forEach(dept => {
            row1.push(dept.name, '');
            row2.push('TARGET', 'ACHIEVED');
        });

        worksheet.spliceRows(1, 1, row1, row2);
        worksheet.mergeCells('A1:A2');
        filteredDepartments.forEach((_, idx) => {
            const startCol = 2 + (idx * 2);
            worksheet.mergeCells(1, startCol, 1, startCol + 1);
        });

        const headerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF16A34A' } };
        const subHeaderFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0FDF4' } };
        const whiteText = { color: { argb: 'FFFFFFFF' }, bold: true };
        const darkText = { color: { argb: 'FF166534' }, bold: true };
        const border = {
            top: { style: 'thin', color: { argb: 'FF000000' } },
            left: { style: 'thin', color: { argb: 'FF000000' } },
            bottom: { style: 'thin', color: { argb: 'FF000000' } },
            right: { style: 'thin', color: { argb: 'FF000000' } }
        };

        worksheet.getRow(1).eachCell((cell) => {
            cell.fill = headerFill;
            cell.font = whiteText;
            cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
            cell.border = border;
        });

        worksheet.getRow(2).eachCell((cell, colNumber) => {
            if (colNumber === 1) {
                cell.fill = headerFill;
                cell.font = whiteText;
            } else {
                cell.fill = subHeaderFill;
                cell.font = darkText;
            }
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
            cell.border = border;
        });

        filteredDistricts.forEach((dist) => {
            const rowData = [dist.district.toUpperCase()];
            filteredDepartments.forEach(dept => {
                rowData.push(
                    dist.targets[dept.id] || 0,
                    dist.achieved && dist.achieved[dept.id] ? dist.achieved[dept.id] : 0
                );
            });
            const row = worksheet.addRow(rowData);
            row.eachCell((cell, colNumber) => {
                cell.border = border;
                cell.alignment = { vertical: 'middle', horizontal: colNumber === 1 ? 'left' : 'center' };
                if (colNumber === 1) cell.font = { bold: true };
            });
        });

        worksheet.views = [{ state: 'frozen', xSplit: 1, ySplit: 2 }];
        const buffer = await workbook.xlsx.writeBuffer();
        saveAs(new Blob([buffer]), `District_Target_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
        console.error("Excel Export Error:", error);
    }
};

/**
 * Optimized PDF Export using jspdf-autotable with Chunking
 */
export const downloadPDF = (filteredDistricts, filteredDepartments) => {
    console.log("PDF Export started with chunking and ASCII cleaning", { dists: filteredDistricts.length, depts: filteredDepartments.length });

    try {
        const doc = new jsPDF('l', 'mm', 'a4');
        const DEPARTMENTS_PER_PAGE = 5;

        const depChunks = [];
        for (let i = 0; i < filteredDepartments.length; i += DEPARTMENTS_PER_PAGE) {
            depChunks.push(filteredDepartments.slice(i, i + DEPARTMENTS_PER_PAGE));
        }

        depChunks.forEach((currDepChunk, chunkIdx) => {
            if (chunkIdx > 0) doc.addPage();

            // Page Header
            doc.setFontSize(16);
            doc.setTextColor(22, 163, 74);
            doc.text('District Wise Department Targets', 14, 15);

            // Prepare table data
            const head = [
                [
                    { content: 'District', rowSpan: 2, styles: { halign: 'left', valign: 'middle', fillColor: [22, 163, 74] } },
                    ...currDepChunk.map(dept => ({
                        content: cleanForPDF(dept.name),
                        colSpan: 2,
                        styles: { halign: 'center', fillColor: [22, 163, 74] }
                    }))
                ],
                [
                    ...currDepChunk.flatMap(() => [
                        { content: 'TARGET', styles: { halign: 'center', fillColor: [240, 253, 244], textColor: [22, 101, 52] } },
                        { content: 'ACHIEVED', styles: { halign: 'center', fillColor: [240, 253, 244], textColor: [22, 101, 52] } }
                    ])
                ]
            ];

            const body = filteredDistricts.map(dist => [
                cleanForPDF(dist.district).toUpperCase(),
                ...currDepChunk.flatMap(dept => {
                    const target = (dist.targets && dist.targets[dept.id]) || 0;
                    const achieved = (dist.achieved && dist.achieved[dept.id]) || 0;
                    return [
                        Number(target).toLocaleString('en-IN'),
                        Number(achieved).toLocaleString('en-IN')
                    ];
                })
            ]);

            autoTable(doc, {
                head: head,
                body: body,
                startY: 25,
                theme: 'grid',
                styles: {
                    fontSize: 8,
                    cellPadding: 3,
                    lineColor: [226, 232, 240],
                    lineWidth: 0.1,
                },
                headStyles: {
                    textColor: [255, 255, 255],
                    fontStyle: 'bold',
                },
                columnStyles: {
                    0: { fontStyle: 'bold', cellWidth: 40 }
                },
                alternateRowStyles: {
                    fillColor: [248, 250, 252]
                },
                margin: { top: 25 },
                didParseCell: (data) => {
                    if (data.section === 'body' && data.column.index > 0) {
                        data.cell.styles.halign = 'center';
                    }
                }
            });
        });

        const blobUrl = doc.output('bloburl');
        window.open(blobUrl, '_blank');

    } catch (error) {
        console.error("Critical PDF Export Error:", error);
        alert("Failed to generate PDF. Check the browser console for details.");
    }
};
