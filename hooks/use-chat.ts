import useSWR from "swr";

const fetcher = (url: string) =>
    fetch(url).then((res) => res.json());

export function useChat(
    leadId?: string
) {

    const {
        data,
        error,
    } = useSWR(
        leadId
            ? `/api/conversations/${leadId}`
            : null,
        fetcher,
        {
            refreshInterval: 2000,
        }
    );

    return {
        messages: data || [],
        isLoading: !data && !error,
        isError: error,
    };
}