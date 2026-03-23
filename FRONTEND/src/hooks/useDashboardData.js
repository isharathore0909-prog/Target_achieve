import { useState, useEffect } from 'react';
import { apiClient } from '../api/apiClient';

/**
 * Hook to fetch dashboard data using centralized API client
 */
export const useDashboardData = (endpoint = '/data') => {
    const [data, setData] = useState({ departments: [], districts: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await apiClient.get(endpoint);
                if (isMounted) {
                    // API returns { success: true, data: { departments, districts } }
                    setData(response.data || { departments: [], districts: [] });
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    console.error("Dashboard Fetch Error:", err);
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [endpoint]);

    return { data, loading, error };
};
