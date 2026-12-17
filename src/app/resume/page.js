import getResumeItems from "@/lib/resume/getResumeItems";
import ResumeSection from "@/components/resume/ResumeSection";
import BookReader from "../../lib/resume/BookReader";
import Resume from "@/components/resume/Resume";

export default async function ResumePage() {
  // Fetch the data from the library function
  const { education, experience } = await getResumeItems();

  return (
    <main className="min-h-screen bg-[#040b14]">
      <Resume />
      {/* Pass the destructured arrays as clean props */}
      <ResumeSection education={education} experience={experience} />
      <div className="mt-4">
        <BookReader />
      </div>
    </main>
  );
}
