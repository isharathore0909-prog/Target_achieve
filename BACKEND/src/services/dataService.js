import { query } from '../config/db.js';

/**
 * Service to handle dashboard data retrieval and transformation
 */
export const getDashboardData = async () => {
    // Optimized SQL query using JSON aggregation for better performance and smaller payload
    const sql = `
        WITH achievement_summary AS (
            SELECT 
                g."District_id"::integer as dist_id,
                s.department_id_id as dept_id,
                SUM(s.total_plants) as total
            FROM admindashboard_totalplantsummary s
            JOIN api_nursery_grampanchayatlist g ON s.address_gp_id_id = g.gp_id
            WHERE s.fy = '2026-27'
            GROUP BY g."District_id", s.department_id_id
        )
        SELECT 
            d."District_name" as district,
            dept.department_name as department,
            dept.id as department_id,
            t.target_department as target,
            COALESCE(ach.total, 0) as achieved
        FROM target_department_api t
        JOIN api_nursery_districtlist d ON t.district_id = d."District_id"::integer
        JOIN api_gov_department dept ON t.department_id = dept.id
        LEFT JOIN achievement_summary ach ON t.district_id = ach.dist_id AND t.department_id = ach.dept_id
        ORDER BY d."District_name", dept.department_name
    `;

    const { rows } = await query(sql);

    // Transform data for the grid
    const districtMap = {};
    const departmentNames = {};

    rows.forEach(row => {
        if (!districtMap[row.district]) {
            districtMap[row.district] = {
                district: row.district,
                targets: {},
                achieved: {}
            };
        }
        districtMap[row.district].targets[row.department_id] = row.target;
        districtMap[row.district].achieved[row.department_id] = row.achieved;
        departmentNames[row.department_id] = row.department;
    });

    const departments = Object.entries(departmentNames)
        .map(([id, name]) => ({
            id: parseInt(id),
            name
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

    const districts = Object.values(districtMap)
        .sort((a, b) => a.district.localeCompare(b.district));

    return { departments, districts };
};
