import * as dataService from '../services/dataService.js';
import { sendSuccess, sendError } from '../middlewares/responseHandler.js';

export const getData = async (req, res) => {
    try {
        const data = await dataService.getDashboardData();
        return sendSuccess(res, data, 'Dashboard data fetched successfully');
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        return sendError(res, error);
    }
};
