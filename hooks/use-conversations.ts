import useSWR from "swr";

const fetcher = (url: string) =>
    fetch(url).then((res) => res.json());

export function useConversations() {

    const {
        data,
        error,
    } = useSWR(
        "/api/conversations",
        fetcher,
        {
            refreshInterval: 2000,
        }
    );

    return {
        conversations: data || [],
        isLoading: !data && !error,
        isError: error,
    };
}