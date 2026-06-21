import { NextResponse } from 'next/server';
import jobsData from '@/data/jobs.json';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title')?.toLowerCase() || '';
  const location = searchParams.get('location')?.toLowerCase() || '';
  
  let filteredJobs = jobsData;

  if (title) {
    filteredJobs = filteredJobs.filter(job => 
      job.title.toLowerCase().includes(title) || 
      job.company.toLowerCase().includes(title)
    );
  }

  if (location) {
    filteredJobs = filteredJobs.filter(job => 
      job.location.toLowerCase().includes(location)
    );
  }

  return NextResponse.json(filteredJobs);
}
