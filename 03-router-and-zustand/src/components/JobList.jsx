import JobCard from './JobCard'

function JobList ({ jobList }) {
  const newJobList = jobList.map(job => ({
    id: job.id,
    data: job.data,
    title: job.titulo,
    company: job.empresa,
    description: job.descripcion,
    country: job.ubicacion,
    salary: job.salario,
    tags: job.data.technology
  }))
  return (
    <div className='jobs-listings'>
      {newJobList.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}

export default JobList
