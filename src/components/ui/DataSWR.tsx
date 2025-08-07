"use client";
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

function DataSWR() {
  const { data, error, isLoading } = useSWR('/api/data', fetcher, {
    refreshInterval: 60000,
    dedupingInterval: 60000,
    revalidateOnFocus: false,
    fallbackData: { message: 'Loading...', time: '' },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data.</div>;
  return (
    <div>
      <div>Message: {data?.message}</div>
      <div>Time: {data?.time}</div>
    </div>
  );
}

export default DataSWR; 