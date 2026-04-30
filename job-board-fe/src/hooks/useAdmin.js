// src/hooks/useAdmin.js
import { useState, useEffect, useCallback } from 'react';
import { adminApi } from '../api/admin';

export function useDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        adminApi.dashboard()
            .then(res => setData(res.data.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return { data, loading };
}

export function useAdminUsers(params = {}) {
    const [users, setUsers] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetch = useCallback(async () => {
        setLoading(true);
        try {
            const res = await adminApi.users(params);
            setUsers(res.data.data);
            setMeta(res.data.meta);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [JSON.stringify(params)]);

    useEffect(() => { fetch(); }, [fetch]);

    return { users, meta, loading, refetch: fetch };
}