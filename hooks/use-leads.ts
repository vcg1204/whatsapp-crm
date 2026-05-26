import useSWR from "swr";

const fetcher = (url: string) =>
    fetch(url).then((res) => res.json());

export function useLeads() {

    const {
        data,
        error,
        mutate,
    } = useSWR(
        "/api/leads",
        fetcher,
        {
            refreshInterval: 2000,
        }
    );

    return {
        leads: data || [],
        isLoading: !error && !data,
        isError: error,
        mutate,
    };
}