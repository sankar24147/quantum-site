import PageHeader from "../components/PageHeader";
import CenterExcellenceSection from "../components/people/CenterExcellenceSection";
import FacultySection from "../components/people/FacultySection";
import StaffTitleSection from "../components/people/StaffTitleSection";
import StaffSection from "../components/people/StaffSection";
import SectionTitle from "../components/people/SectionTitle";
import StudentsSection from "../components/people/StudentsSection";
import SimpleFooter from "../components/SimpleFooter";

function People() {

  const facultyData = [
    {
      name: "Anil Prabhakar",
      department: "Electrical Engineering",
      image: "/images/fac1.jpg"
    },
    {
      name: "Arul Lakshminarayan",
      department: "Physics",
      image: "/images/fac2.jpg"
    },
    {
      name: "Deepa Venkitesh",
      department: "Electrical Engineering",
      image: "/images/fac3.jpg"
    },
    {
      name: "Krishna Jagannathan",
      department: "Electrical Engineering",
      image: "/images/fac4.jpg"
    },
    {
      name: "Nicolas Gheeraert",
      department: "Physics",
      image: "/images/fac5.jpg"
    },
    {
      name: "Nitin Chandrachoodan",
      department: "Electrical Engineering",
      image: "/images/fac6.jpg"
    }
  ];
  const staffData = [
  {
    name: "Balakrishnan Viswanathan",
    role: "Postdoctoral Research Fellow, Physics",
    email: "bala.krishvishwa@gmail.com",
    image: "/images/staff1.jpg"
  },
  {
    name: "Ramdas N",
    role: "Postdoctoral Research Fellow, Physics",
    email: "ic37306@imail.iitm.ac.in",
    image: "/images/staff2.jpg"
  },
  {
    name: "Shrikant Utagi",
    role: "Postdoctoral Research Fellow, Physics",
    email: "shrikant.phys@gmail.com",
    image: "/images/staff3.jpg"
  },
  {
    name: "Soumyasree Jena",
    role: "Postdoctoral Research Fellow, Chemistry",
    email: "ic38612@imail.iitm.ac.in",
    image: "/images/staff4.jpg"
  }
  ];
  const studentsData = [
  {
    name: "Abinash Sahu",
    role: "Graduate Student, Physics",
    email: "abinashsahu96@gmail.com",
    image: "/images/stu1.jpg"
  },
  {
    name: "Bishal Kumar Das",
    role: "Graduate Student, Physics",
    email: "bishal.9197@physics.iitm.ac.in",
    image: "/images/stu2.jpg"
  },
  {
    name: "Naga Dileep Varikuti",
    role: "Graduate Student, Physics",
    email: "vndileep@physics.iitm.ac.in",
    image: "/images/stu3.jpg",
    link: "#"
  },
  {
    name: "Sourav Manna",
    role: "Graduate Student, Physics",
    email: "ph19d206@smail.iitm.ac.in",
    image: "/images/stu4.jpg"
  }
  ];

  return (
    <>
      <PageHeader title="People" />
      <CenterExcellenceSection />
      <FacultySection facultyData={facultyData} />
      <StaffTitleSection />
      <StaffSection staffData={staffData} />
      <SectionTitle title="Students at CQuICC" />
      <StudentsSection studentsData={studentsData} />
      <SimpleFooter />
    </>
  );
}

export default People;