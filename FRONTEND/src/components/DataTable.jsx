import React, { memo } from 'react';

const TableRow = memo(({ dist, index, filteredDepartments }) => (
    <tr className={index % 2 !== 0 ? 'alt-row' : ''}>
        <td className="district-cell">
            {dist.district}
        </td>
        {filteredDepartments.map((dept) => (
            <React.Fragment key={dept.id}>
                <td className="target-cell">
                    {dist.targets[dept.id] ? Number(dist.targets[dept.id]).toLocaleString('en-IN') : '-'}
                </td>
                <td className="achieved-cell">
                    {dist.achieved && dist.achieved[dept.id] ? Number(dist.achieved[dept.id]).toLocaleString('en-IN') : '0'}
                </td>
            </React.Fragment>
        ))}
    </tr>
));

const DataTable = ({ filteredDistricts, filteredDepartments }) => (
    <div className="table-wrapper">
        <table className="table">
            <thead>
                <tr style={{ height: '100px' }}>
                    <th rowSpan="2" className="district-header">
                        District
                    </th>
                    {filteredDepartments.map((dept) => (
                        <th key={dept.id} colSpan="2" style={{ verticalAlign: 'top' }}>
                            <div style={{ padding: '4px', lineHeight: '1.2' }}>{dept.name}</div>
                        </th>
                    ))}
                </tr>
                <tr>
                    {filteredDepartments.map((dept) => (
                        <React.Fragment key={dept.id}>
                            <th className="sub">TARGET</th>
                            <th className="sub">ACHIEVED</th>
                        </React.Fragment>
                    ))}
                </tr>
            </thead>

            <tbody>
                {filteredDistricts.map((dist, index) => (
                    <TableRow
                        key={dist.district}
                        dist={dist}
                        index={index}
                        filteredDepartments={filteredDepartments}
                    />
                ))}
            </tbody>
        </table>
    </div>
);

export default memo(DataTable);
