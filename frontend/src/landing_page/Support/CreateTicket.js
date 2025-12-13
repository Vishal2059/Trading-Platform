import "./Toggle.css";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-8">
          <input
            type="checkbox"
            id="toggle1"
            hidden
            className="form-control  "
          />
          <label for="toggle1" className="hover-box container-fluid p-3 mt-5">
            <i className="fa-solid fa-plus pe-3 me-3"></i>
            Account Opening
          </label>

          <div className="target-box1 text-black">
            <ul className="cutom-drop ">
              <a href="#">
                <li className="text-black"> Resident individual</li>
              </a>

              <a href="#">
                <li className="text-black">Minor</li>
              </a>

              <a hre className="text-black"f="#">
                <li className="text-black">Non Resident Indian (NRI)</li>
              </a>

              <a href="#">
                <li  className="text-black">Company, Partnership, HUF and LLp</li>
              </a>

              <a href="#">
                <li>Glossary</li>
              </a>
            </ul>
          </div>
          <input
            type="checkbox"
            id="toggle2"
            hidden
            className="form-control text-primary "
          />
          <label for="toggle2" className="hover-box container-fluid p-3 mt-4">
            <i class="fa-regular fa-circle-user me-3 "></i>
            Your Easy Trade Account
          </label>

          <div className="target-box2">
            <ul className="cutom-drop ">
              <a href="#">
                <li className="text-black">Your Profile</li>
              </a>

              <a href="#">
                <li className="text-black">Account modification</li>
              </a>

              <a href="#">
                <li className="text-black">Non Resident Indian (NRI)</li>
              </a>

              <a href="#">
                <li className="text-black">
                  Client Master Report (CMR) and Depository Participant (DP)
                </li>
              </a>

              <a href="#">
                <li className="text-black">Nomination</li>
              </a>

              <a href="#">
                <li className="text-black">Transfer and conversion of securities</li>
              </a>
            </ul>
          </div>
          <input
            type="checkbox"
            id="toggle3"
            hidden
            className="form-control text-primary "
          />
          <label for="toggle3" className="hover-box container-fluid p-3 mt-4">
            <i class="fa-brands fa-uikit me-3"></i>
            Kite
          </label>

          <div className="target-box3">
            <ul className="cutom-drop ">
              <a href="#">
                <li className="text-black">IPO</li>
              </a>

              <a href="#">
                <li className="text-black">Trading FAQs</li>
              </a>

              <a href="#">
                <li className="text-black">Margin Trading Facility (MTF) and Margins</li>
              </a>

              <a href="#">
                <li className="text-black">Charts and orders</li>
              </a>

              <a href="#">
                <li className="text-black">Alerts and Nudges</li>
              </a>

              <a href="#">
                <li className="text-black">General</li>
              </a>
            </ul>
          </div>
          <input
            type="checkbox"
            id="toggle4"
            hidden
            className="form-control text-primary "
          />
          <label for="toggle4" className="hover-box container-fluid p-3 mt-4">
            <i class="fa-solid fa-indian-rupee-sign me-3"></i>
            Funds
          </label>

          <div className="target-box4">
            <ul className="cutom-drop ">
              <a href="#">
                <li  className="text-black">Resident individual </li>
              </a>

              <a href="#">
                <li className="text-black">Minor</li>
              </a>

              <a href="#">
                <li className="text-black">Non Resident Indian (NRI)</li>
              </a>

              <a href="#">
                <li className="text-black">Company, Partnership, HUF and LLp</li>
              </a>

              <a href="#">
                <li className="text-black">Glossary</li>
              </a>
            </ul>
          </div>
          <input
            type="checkbox"
            id="toggle5"
            hidden
            className="form-control text-primary "
          />
          <label for="toggle5" className="hover-box container-fluid p-3 mt-4">
            <i class="fa-brands fa-nfc-directional me-3"></i>
            Console
          </label>

          <div className="target-box5">
            <ul className="cutom-drop ">
              <a href="#">
                <li className="text-black">Portfolio</li>
              </a>

              <a href="#">
                <li className="text-black">Corporate actions</li>
              </a>

              <a href="#">
                <li className="text-black">Funds statement</li>
              </a>

              <a href="#">
                <li className="text-black">Reports</li>
              </a>

              <a href="#">
                <li>Profile</li>
              </a>
              <a href="#">
                <li>Segments</li>
              </a>
            </ul>
          </div>
          <input
            type="checkbox"
            id="toggle6"
            hidden
            className="form-control text-primary "
          />
          <label for="toggle6" className="hover-box container-fluid p-3 mt-4">
            <i class="fa-solid fa-coins me-3"></i>
            Coin
          </label>

          <div className="target-box6">
            <ul className="cutom-drop ">
              <a href="#">
                <li className="text-black">Mutual funds</li>
              </a>

              <a href="#">
                <li className="text-black">National Pension Scheme (NPS)</li>
              </a>

              <a href="#">
                <li className="text-black">Features on Coin</li>
              </a>

              <a href="#">
                <li className="text-black">Payments and Orders</li>
              </a>

              <a href="#">
                <li className="text-black">General</li>
              </a>
            </ul>
          </div>
        </div>
        <div className="col-4 p-5">
          <div
            className="row pt-3"
            style={{
              backgroundColor: "#fefee2",
              textDecoration: "underline",
              fontSize: "16px",
            }}
          >
            <div className="p-4">
              <ul>
                <a href="#">
                  <li className="mb-3 text-black">
                    Adjustment of Futures and Options contracts of ADANIENT due
                    to Rights issue
                  </li>
                </a>
                <a href="#">
                  <li className="mb-3 text-black">Latest Intraday leverages and Square-off timings</li>
                </a>
              </ul>
            </div>
          </div>
          <div className="row mt-5 ">
            {/* <div className="border border-black p-3">
                <h4>Quick links</h4>
                <ol>
                    <a href="#" ><a href="#"><li><li>Track account opening</li></a></li></a>
                    <a href="#"><a href="#"><li><li>Track Segments activation</li></a></li></a>
                    <a href="#"><li>Intraday margin</li></a>
                    <a href="#"><li>kite user manual</li></a>
                    <a href="#"><li>Lear how to create a ticket</li></a>
                </ol>
            </div> */}
            <table className=" table border border-black" >
                <thead className="table text-black">
                    <tr>
                        <th className=" text-black">Ouick links</th>
                    </tr>
                </thead>
                <tbody >
                    <ol>
                         <tr>
                        <a href="#"><li><td className=" text-black">Track account opening</td> </li></a>
                    </tr>
                    <tr>
                        <a href="#"><li><td className=" text-black">Track account opening</td> </li></a>
                    </tr>
                    <tr>
                        <a href="#"><li><td className=" text-black">Track account opening</td> </li></a>
                    </tr>
                    <tr>
                        <a href="#"><li><td className=" text-black" >Track account opening</td> </li></a>
                    </tr>
                    <tr>
                        <a href="#"><li><td className=" text-black">Track account opening</td></li></a>
                    </tr>
                    </ol>
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
