const Job = require("../modules/jobs");

const newJob = async (req, res) => {
  try {
    const image = req.file
      ? `/service/uploads/${req.file.filename}`
      : undefined;
    const {
      job_title,
      company,
      open_date,
      close_date,
      description,
      qualification,
      application_instruction,
      job_type,
      location,
      category,
      job_level,
    } = req.body;

    const data = new Job({
      job_title,
      company,
      open_date,
      close_date,
      description,
      qualification,
      application_instruction,
      job_type,
      location,
      category,
      job_level,
      image,
    });
    const createdJob = await Job.create(data);
    res.status(201).json({
      msg: "Job added successfully",
      job: createdJob,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to create the job." });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to load jobs." });
  }
};

const deleteJob = async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob) {
      return res.status(404).json({ msg: "No job with this id was found." });
    }
    res.status(200).json({ msg: "The job has been deleted." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Unable to delete the job." });
  }
};

module.exports = { newJob, getAllJobs, deleteJob };
