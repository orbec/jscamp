import JobCard from './JobCard'
import type { JobAPI, Job } from '../types'
import jobMapper from '../mappers/JobMapper'

function JobList ({ jobList }: { jobList: JobAPI[] }) {
  const newJobList: Job[] = jobList.map(job => jobMapper(job))
  return (
    <div className='jobs-listings'>
      {newJobList.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}

export default JobList
