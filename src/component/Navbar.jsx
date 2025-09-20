import { Button, Modal } from 'antd';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SignatureCanvas from 'react-signature-canvas';

const Navbar = () => {
      const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [empId, setEmpId] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");

  const [isCheckIn, setIsCheckIn] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [tableData, setTableData] = useState([]);
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkInDate, setCheckInDate] = useState(null);

  const [attendData, setAttendData] = useState([]);

  // Signature canvas
  const [sign, setSign] = useState(null);
  const [url, setUrl] = useState("");

  const handleClear = () => {
    if (sign) sign.clear();
    setUrl("");
  };

  const handleGenerate = () => {
    if (sign) setUrl(sign.getCanvas().toDataURL("image/png"));
  };

  useEffect(() => {
    const fullName = localStorage.getItem("name") || "John Doe";
    const nameArr = fullName.split(" ");
    setFname(nameArr[0] || "");
    setLname(nameArr[1] || "");
    setEmpId(localStorage.getItem("empId") || "123");
  }, []);
  //Fetch attendance data 
  useEffect(()=>{
    const fetchData = async () => {
      try {
        const res = await axios.get("http://192.168.18.198:8084/api/v2/hrsupport/attendance")
        setAttendData(res.data)
      } catch (error) {
        console.log("error fetching attendance data", error);
      }
      
    }
    fetchData()
  },[])

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isCheckIn) {
      // ✅ Check In 
      const nowTime = new Date().toLocaleTimeString();
      setCheckInTime(nowTime);

      const nowDate = new Date().toLocaleDateString();
      setCheckInTime(nowDate);

      const payload = {
        fname,
        lname,
        empId,
        status,
        department,
        signature: url,
        checkInTime: now,
      };

      const res = await axios.post("https://jsonplaceholder.typicode.com/posts", payload);
      setTableData([...tableData, res.data]);
      alert("✅ Checked In successfully!");
      setIsCheckIn(true);

      // clear fields for next step
      // setStatus("");
      // setDepartment("");
      setUrl("");
    } else {
      // ✅ Check Out (submit only checkOutTime + empId)
      const now = new Date().toLocaleString();

      const payload = {
        empId,
        checkOutTime: now,
      };

      const res = await axios.post("https://jsonplaceholder.typicode.com/posts", payload);

      // update checkOutTime in tableData for that employee
      setTableData((prev) =>
        prev.map((item) =>
          item.empId === empId ? { ...item, checkOutTime: now } : item
        )
      );

      alert("✅ Checked Out successfully!");
      setIsCheckIn(false);
      setCheckInTime(null);
      setUrl("");
      setStatus("");
      setDepartment("");
    }

    setIsModalOpen(false);
  };
    return (
        <>
          <div className="hero_area">

        <div className="bg-box">
  <img src="images/hero-bg.jpg" alt />
</div>

     <header className="header_section">
  <div className="container">
    <nav className="navbar navbar-expand-lg custom_nav-container ">
      <Link className="navbar-brand" to="index.html">
        <span>
          HR SUPPORT
        </span>
      </Link>
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="true" aria-label="Toggle navigation">
        <span className> </span>
      </button>
      <div className="navbar-collapse collapse show" id="navbarSupportedContent" style={{}}>

        <ul className="navbar-nav  mx-auto ">
          <li className="nav-item active">
            <Link className="nav-link" to="/home">Home <span className="sr-only">(current)</span></Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/payroll">Payroll</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/Leave">Leave Request</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/recruitment">Recruitment</Link>
          </li>
        </ul>
        <div className="user_option">
          <Link href className="user_link">
            {/* <i className="fa fa-user" aria-hidden="true" /> */}
            <i className="fa fa-user" aria-hidden="true" />
          </Link>
          <Link className="cart_link" to="#">
            <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 456.029 456.029" style={{enableBackground: 'new 0 0 456.029 456.029'}} xmlSpace="preserve">
              <g>
                <g>
                  <path d="M345.6,338.862c-29.184,0-53.248,23.552-53.248,53.248c0,29.184,23.552,53.248,53.248,53.248
             c29.184,0,53.248-23.552,53.248-53.248C398.336,362.926,374.784,338.862,345.6,338.862z" />
                </g>
              </g>
              <g>
                <g>
                  <path d="M439.296,84.91c-1.024,0-2.56-0.512-4.096-0.512H112.64l-5.12-34.304C104.448,27.566,84.992,10.67,61.952,10.67H20.48
             C9.216,10.67,0,19.886,0,31.15c0,11.264,9.216,20.48,20.48,20.48h41.472c2.56,0,4.608,2.048,5.12,4.608l31.744,216.064
             c4.096,27.136,27.648,47.616,55.296,47.616h212.992c26.624,0,49.664-18.944,55.296-45.056l33.28-166.4
             C457.728,97.71,450.56,86.958,439.296,84.91z" />
                </g>
              </g>
              <g>
                <g>
                  <path d="M215.04,389.55c-1.024-28.16-24.576-50.688-52.736-50.688c-29.696,1.536-52.224,26.112-51.2,55.296
             c1.024,28.16,24.064,50.688,52.224,50.688h1.024C193.536,443.31,216.576,418.734,215.04,389.55z" />
                </g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
              <g>
              </g>
            </svg>
          </Link>
          <form className="form-inline">
            <button className="btn  my-2 my-sm-0 nav_search-btn" type="submit">
              <i className="fa fa-search" aria-hidden="true" />
            </button>
          </form>
          {/* <Link href className="order_online">
            Order Online
          </Link> */}
       
<Button
  className="order_online"
  onClick={showModal}
  style={{
    backgroundColor: "#ffbe33",
    color: "#fff",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center", 
    alignItems: "center",     
    fontSize:"16px"
  }}
>
  {isCheckIn ? "Check Out" : "Check In"}
</Button>


      <Modal
        title={isCheckIn ? "Employee Check Out" : "Employee Check In"}
        open={isModalOpen}
        onCancel={handleCancel}
        okText={isCheckIn ? "Check Out" : "Check In"}
        cancelText="Close"
        onOk={handleSubmit}
        width={800}
        okButtonProps={{
          style: { backgroundColor: "#075614", borderRadius: "8px", color: "white", width: "100px" },
        }}
        cancelButtonProps={{
          style: { backgroundColor: "#ba050e", borderRadius: "8px", color: "white", width: "100px" },
        }}
      >
        <form>
          <div className="names">
            <div className="fname input-names">
              <label>First Name</label>
              <input type="text" value={fname} readOnly />
            </div>
            <div className="lname input-names">
              <label>Last Name</label>
              <input type="text" value={lname} readOnly />
            </div>
          </div>

          <div className="field">
            <label>Employee ID</label>
            <input type="text" value={empId} readOnly />
          </div>

          <div className="field">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} required>
              <option value="">--Select Status--</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
            </select>
          </div>

          <div className="field">
            <label>Department</label>
            <select value={department} onChange={(e) => setDepartment(e.target.value)} required>
              <option value="">--Select Department--</option>
              <option value="IT">IT</option>
              <option value="Accountancy">Accountancy</option>
              <option value="HR">HR</option>
            </select>
          </div>

          <div className="field">
            <h2>Employee Signature</h2>
            <div className="signature">
            <SignatureCanvas
              canvasProps={{ width: 300, height: 100, className: "sigCanvas" }}
              ref={setSign}
            />

            </div>
            <div className="btn_clear" style={{ marginTop: "10px" }}>
              <button type="button" onClick={handleClear} style={{ marginRight: "10px", width: "80px", height: "30px", backgroundColor: "red", color: "white" }}>
                Clear
              </button>
              <button type="button" onClick={handleGenerate} style={{ width: "80px", height: "30px", backgroundColor: "green", color: "white" }}>
                Save
              </button>
            </div>
          </div>
        </form>
      </Modal>
        </div>
      </div>
    </nav>
  </div>
</header>

<section className="slider_section ">
  <div id="customCarousel1" className="carousel slide" data-ride="carousel">
    <div className="carousel-inner">
      <div className="carousel-item active">
        <div className="container ">
          <div className="row">
            <div className="col-md-7 col-lg-6 ">
              <div className="detail-box">
                <h1>
                  Fast Food Restaurant
                </h1>
                <p>
                  Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.
                </p>
                <div className="btn-box">
                  <a href className="btn1">
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="carousel-item ">
        <div className="container ">
          <div className="row">
            <div className="col-md-7 col-lg-6 ">
              <div className="detail-box">
                <h1>
                  Fast Food Restaurant
                </h1>
                <p>
                  Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.
                </p>
                <div className="btn-box">
                  <a href className="btn1">
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="carousel-item">
        <div className="container ">
          <div className="row">
            <div className="col-md-7 col-lg-6 ">
              <div className="detail-box">
                <h1>
                  Fast Food Restaurant
                </h1>
                <p>
                  Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.
                </p>
                <div className="btn-box">
                  <a href className="btn1">
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="container">
      <ol className="carousel-indicators">
        <li data-target="#customCarousel1" data-slide-to={0} className="active" />
        <li data-target="#customCarousel1" data-slide-to={1} />
        <li data-target="#customCarousel1" data-slide-to={2} />
      </ol>
    </div>
  </div>
</section>
  {/* Attendance Table */}
      <table style={{ marginTop: "20px", borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>S/N</th>
            <th>Full Name</th>
            <th>Employee ID</th>
            <th>Status</th>
            <th>Department</th>
            <th>Signature</th>
            <th>Check In Time</th>
            <th>Check Out Time</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((data, idx) => (
            <tr key={idx}>
              <td>{data.id || idx + 1}</td>
              <td>{data.fname} {data.lname}</td>
              <td>{data.empId}</td>
              <td>{data.status || "-"}</td>
              <td>{data.department || "-"}</td>
              <td>
                {data.signature ? (
                  <img src={data.signature} alt="signature" style={{ width: "100px", height: "50px" }} />
                ) : (
                  "-"
                )}
              </td>
              <td>{data.checkInTime || "-"}</td>
              <td>{data.checkOutTime || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
        <table style={{ marginTop: "20px", borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>S/N</th>
            <th>EMPLOYEE NAME</th>
            <th>DATE</th>
            <th>CHECK IN TIME</th>
            <th>CHECK OUT TIME</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {attendData.map((data, idx) => (
            <tr key={idx}>
              <td>{data.id || idx + 1}</td>
              <td>{data.employeeId}</td>
              <td>{data.date}</td>
              <td>{data.checkInTime || "-"}</td>
              <td>{data.checkOutTime || "-"}</td>
              <td>{data.status || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
          </div>
        </>

    );
}

export default Navbar;
