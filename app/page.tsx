import { FaSearch, FaBook, FaInfoCircle, FaUserCircle } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#2f2f2f] p-8">
      {/* Container */}
      <div className="flex w-full bg-white shadow-xl rounded-sm overflow-hidden">

        {/* Sidebar */}
        <aside className="w-64 bg-gradient-to-b from-[#9e3b12] to-[#d67d4f] text-white">
          <div className="text-3xl font-bold p-6">
            Logo
          </div>

          <nav className="mt-8 space-y-6 px-6">

            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
              <FaSearch />
              <span>ค้นหารายวิชา</span>
            </div>

            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
              <FaBook />
              <span>จัดตารางเรียน</span>
            </div>

            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
              <FaInfoCircle />
              <span>เกี่ยวกับเรา</span>
            </div>

          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 bg-gray-100 p-8">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#a53c12] to-[#d57c4d] rounded-md px-8 py-6 flex justify-between items-center text-white">

            <h1 className="text-3xl font-bold">
              รายละเอียดวิชา
            </h1>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-semibold">
                  Juan Resident
                </p>
                <p className="text-sm">
                  Barangay Member
                </p>
              </div>

              <FaUserCircle size={45} />
            </div>

          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">

            <button className="border rounded-md px-6 py-2 bg-white shadow hover:bg-gray-50">
              กลับ
            </button>

            <button className="border rounded-md px-6 py-2 bg-white shadow hover:bg-gray-50">
              เขียนรีวิว
            </button>

          </div>

          {/* Content */}
          <div className="mt-6">

            <h2 className="text-3xl font-bold">
              0201107 LRN STUD ACT
            </h2>

            <h3 className="font-bold mt-2 text-xl">
              การเรียนรู้ผ่านกิจกรรมนิสิต
            </h3>

            <p className="font-semibold text-lg">
              LEARNING THROUGH STUDENT ACTIVITIES
            </p>

            {/* Info */}
            <div className="grid grid-cols-2 gap-8 mt-8">

              <div className="space-y-4">

                <div>
                  <p className="text-gray-500">คณะ</p>
                  <p className="font-semibold">
                    ศูนย์การศึกษาทั่วไป
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">รูปแบบรายวิชา</p>
                  <p className="font-semibold">
                    LECT/FWK
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">สอบกลางภาค</p>
                  <p className="font-semibold">
                    TBA
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">เงื่อนไขรายวิชา</p>
                  <p className="font-semibold">
                    -
                  </p>
                </div>

              </div>

              <div className="space-y-4">

                <div>
                  <p className="text-gray-500">
                    ภาควิชา/กลุ่มวิชา
                  </p>
                  <p className="font-semibold">
                    ศูนย์การศึกษาทั่วไป
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    หน่วยกิต
                  </p>
                  <p className="font-semibold">
                    3
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    สอบปลายภาค
                  </p>
                  <p className="font-semibold">
                    TBA
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    วิธีการวัดผล
                  </p>
                  <p className="font-semibold">
                    Letter Grade
                  </p>
                </div>

              </div>

            </div>

            {/* Description */}
            <div className="mt-8">

              <h3 className="font-bold mb-2">
                คำอธิบายรายวิชา (ภาษาไทย)
              </h3>

              <p className="text-gray-700 leading-7">
                แนวคิด คุณค่าและความสำคัญของการทำกิจกรรมนิสิต
                กระบวนการแสวงหาและสังเคราะห์ความรู้อย่างเป็นระบบ
                การออกแบบโครงการ การวางแผน งบประมาณ
                การประเมินผล และการนำเสนอผลงาน
              </p>

            </div>

            <div className="mt-6">

              <h3 className="font-bold mb-2">
                คำอธิบายรายวิชา (ภาษาอังกฤษ)
              </h3>

              <p className="text-gray-700 leading-7">
                Concept, goal and advantages of student activities;
                process of seeking and synthesizing knowledge;
                project design, planning, budgeting and evaluation;
                implementation and presentation of projects.
              </p>

            </div>

            {/* Table */}
            <div className="mt-10 border rounded-lg bg-white p-6 shadow">

              <h2 className="font-bold text-2xl mb-4">
                Group: GENED-IN
              </h2>

              <table className="w-full border-collapse">

                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">ผู้สอน</th>
                    <th className="text-left">วันเวลาเรียน</th>
                    <th className="text-left">ห้องเรียน</th>
                    <th className="text-left">รูปแบบ</th>
                  </tr>
                </thead>

                <tbody>

                  <tr className="border-b">
                    <td className="py-2">Staff</td>
                    <td>WED 13:00 - 16:00</td>
                    <td>AR AR</td>
                    <td>LECT</td>
                  </tr>

                  <tr className="border-b">
                    <td className="py-2">Staff</td>
                    <td>THU 13:00 - 16:00</td>
                    <td>AR AR</td>
                    <td>LECT</td>
                  </tr>

                  <tr className="border-b">
                    <td className="py-2">Staff</td>
                    <td>FRI 13:00 - 16:00</td>
                    <td>AR AR</td>
                    <td>LECT</td>
                  </tr>

                  <tr>
                    <td className="py-2">Staff</td>
                    <td>IA IA - IA</td>
                    <td>AR AR</td>
                    <td>FWK</td>
                  </tr>

                </tbody>

              </table>

              <div className="flex justify-end mt-4">
                <button className="bg-[#9e3b12] text-white px-5 py-2 rounded hover:bg-[#85320f]">
                  + เลือก
                </button>
              </div>

            </div>

          </div>

        </main>

      </div>
    </div>
  );
}