import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const phone = "+917483905327";
  const display = "+91 7483905327";
  const wa = (
    message = "Hello, I would like to enquire about a stay at IndiraBalaKrishna.",
  ) => `https://wa.me/917483905327?text=${encodeURIComponent(message)}`;

  const [unit, setUnit] = React.useState("1 BHK Unit 1");
  const [guests, setGuests] = React.useState(2);
  const [inDate, setInDate] = React.useState("");
  const [outDate, setOutDate] = React.useState("");
  const [rate, setRate] = React.useState(700);
  const nights =
    inDate && outDate
      ? Math.max(0, (new Date(outDate) - new Date(inDate)) / 86400000)
      : 0;
  const total = nights * guests * rate;

  const places = [
    ["KORAVADI BEACH", "1 km", null],
    ["Shri Murdeshwara Beach", "77 km", null],
    ["Maravanthe Beach", "28 km", null],
    ["NH66 Bus Stop", "200 m", null],
    ["Anegudde Temple", "1 km", null],
    ["Udupi Sri Krishna Temple", "25 km", null],
    ["Kamalashile Temple", "40 km", null],
    ["Pakashala Hotel, Kumbashi", "1 km", null],
    ["Sowkur Temple", "15 km", null],
    ["Panambur Beach, Mangalore", "75 km", null],
    ["Dakshin Kaashi Gokarna", "150 km", null],
    ["Sri Mookambika Temple", "45 km", null],
    ["Shree Chandika Durgaaparameshwari Temple", "Temple · Kumbashi", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Shri+Chandikadurgaparameshwari+Temple,+NH-66,+Kumbashi,+Karnataka+576257"],
    ["Hattiangadi Sri Siddhivinayaka Temple", "Temple · Hattiangady", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Hattiangadi+Sri+Siddhivinayaka+Temple,+JPWM%2BQ62,+Kundapur,+Hattiangady,+Karnataka+576283"],
    ["Sri Vinayaka Temple Guddattu", "Temple · Guddattu", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Shri+Vinayaka+Temple+Guddattu,+HQ3R%2B256,+Shiriyara-Guddattu+Road,+Guddattu+Kundapura,+Yedadi+Matyadi,+Karnataka+576222"],
    ["Kodi Delta Point", "View point · Kundapur", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Kodi+Delta+Point,+Kodi+End,+near+Seawalk+entry,+Point,+Kundapur,+Karnataka+576217"],
    ["Hidlumane Falls Trekking", "Waterfall · Trekking", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Hidlumane+Falls+trekking,+WW46%2B962,+Nittur,+Kattinahole,+Karnataka+577452"],
    ["Bengre Beach Delta Point", "Beach · Delta", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Bengre+Beach+Delta+Point,+Kodi+Bengare-Hoode+Rd,+Bengre,+Kodi,+Karnataka+576218"],
    ["Kodachadri Peak", "Hill · Kollur", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Kodachadri+Hill,+Kollur,+Karnataka+577452"],
    ["Belligundi Falls", "Waterfall · Karani", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Belligundi+falls+(karani),+WMWX%2B483,+Kattinakaru,+Karnataka+577453"],
    ["Thombattu Falls", "Waterfall · Machattu", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/Thombattu(irkigedde)+Falls,+MXGM%2BXHF,+Machattu+Proper,+Karnataka+576227"],
    ["St Marys Island Malpe Beach", "Island · Malpe", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/St.Mary's+Island,+St+Mary%E2%80%99s+Island,+Malpe,+Karnataka+576108"],
    ["The Great Mangrove Islands", "Mangrove · Kodi Kanyana", "https://www.google.com/maps/dir/HM7W%2B2W4,+Anegudde,+Karnataka/The+Great+Mangrove+Islands,+FMWW%2BW9,+Kodi+Kanyana,+Saligrama,+Karnataka+576226"]
  ];

  function enquire(event) {
    event.preventDefault();

    const message = `Hello IndiraBalaKrishna, I want to enquire about ${unit}, ${guests} guests, ${inDate} to ${outDate} (${nights} nights). Please confirm availability and final price.`;
    window.open(wa(message), "_blank");
  }

  return (
    <>
      <header>
        <a className="logo" href="#home">
          IBK{" "}
          <span>
            INDIRABALAKRISHNA
            <small>ANEGUDDE · KARNATAKA</small>
          </span>
        </a>

        <nav id="main-navigation">
          <a href="#stay">Our Stay</a>
          <a href="#location">Must Visit Places</a>
          <a href="#booking">Booking</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="call" href={`tel:${phone}`}>
          ☎ Call us
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            <label>YOUR PRIVATE STAY IN ANEGUDDE</label>
            <h1>
              Feel at Home,
              <br />
              <i>wherever you travel.</i>
            </h1>
            <p>
              Welcome to IndiraBalaKrishna. Choose from a Studio and Three
              Individual 1 BHK units, with convenient access to NH66, nearby
              Temples and The Coast.
            </p>
            <a className="button" href="#booking">
              Enquire about a stay ↗
            </a>{" "}
            <a className="button outline" href={wa()} target="_blank">
              WhatsApp us
            </a>
          </div>
        </section>

        <section id="stay">
          <label>WELCOME TO INDIRABALAKRISHNA</label>
          <h2>
            Your Own Space
            <br />
            <i>Away from the Rush.</i>
          </h2>
          <p className="intro">
            A Comfortable base for exploring Anegudde, Kumbashi, Kundapura and
            the surrounding Coastal region.
          </p>

          <div className="units">
            {[1, 2, 3, 4].map((number) => (
              <article key={number}>
                <div className="unitpic">
                  0{number}
                  <span>
                    {number === 1
                      ? "RK"
                      : number === 2
                        ? "1 BHK 1"
                        : number === 3
                          ? "1 BHK 2"
                          : "1 BHK 3"}
                  </span>
                </div>
                <h3>
                  {number === 1
                    ? "RK"
                    : number === 2
                      ? "1 BHK Unit 1"
                      : number === 3
                        ? "1 BHK Unit 2"
                        : "1 BHK Unit 3"}
                </h3>
                <p>
                  {number === 1
                    ? "Private Room and Kitchen."
                    : "Private One-Bedroom, Hall and Kitchen."}
                </p>
                <button
                  onClick={() => {
                    setUnit(
                      number === 1
                        ? "RK"
                        : number === 2
                          ? "1 BHK Unit 1"
                          : number === 3
                            ? "1 BHK Unit 2"
                            : "1 BHK Unit 3",
                    );
                    document
                      .querySelector("#booking")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Enquire about this unit ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="booking" id="booking">
          <div>
            <label>PLAN YOUR VISIT</label>
            <h2>
              Choose your dates.
              <br />
              <i>We'll help with the rest.</i>
            </h2>
            <p>
              Rates depend on the number of guests and length of stay. The
              sample rate below is editable; please confirm the actual rate
              with us before booking.
            </p>
            <p>
              ✓ One Studio, Three Individual bookable 1 BHK units
              <br />
              ✓ Per-person and duration-based estimate
              <br />
              ✓ Direct booking assistance by phone or WhatsApp
            </p>
          </div>

          <form onSubmit={enquire}>
            <h3>Room enquiry</h3>

            <label>
              Choose unit
              <select
                value={unit}
                onChange={(event) => setUnit(event.target.value)}
              >
                {[1, 2, 3, 4].map((number) => (
                  <option key={number}>
                    {number === 1
                      ? "RK"
                      : number === 2
                        ? "1 BHK Unit 1"
                        : number === 3
                          ? "1 BHK Unit 2"
                          : "1 BHK Unit 3"}
                  </option>
                ))}
              </select>
            </label>

            <div className="twocol">
              <label>
                Check-in
                <input
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  required
                  value={inDate}
                  onChange={(event) => setInDate(event.target.value)}
                />
              </label>

              <label>
                Check-out
                <input
                  type="date"
                  min={inDate || new Date().toISOString().slice(0, 10)}
                  required
                  value={outDate}
                  onChange={(event) => setOutDate(event.target.value)}
                />
              </label>
            </div>

            <label>
              Guests
              <select
                value={guests}
                onChange={(event) => setGuests(+event.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Sample rate per guest / night (₹)
              <input
                type="number"
                min="0"
                value={rate}
                onChange={(event) => setRate(+event.target.value)}
              />
            </label>

            <div className="estimate">
              <span>Duration</span>
              <b>{nights} nights</b>
              <span>Indicative estimate</span>
              <b>₹{total.toLocaleString("en-IN")}</b>
              <small>
                Sample only. Final price and availability must be confirmed by
                IndiraBalaKrishna.
              </small>
            </div>

            <button className="button" type="submit">
              Send WhatsApp booking enquiry ↗
            </button>
            <small>
              No online payment is collected. Your stay is not confirmed until
              the property confirms it.
            </small>
          </form>
        </section>

        <section id="location">
          <label>WELL CONNECTED</label>
          <h2>
            Explore Must Visit Places
            <br />
            <i>Around South West Cost.</i>
          </h2>

          <div className="places">
            {places.map(([place, detail, directionsUrl]) => (
              <a
                className="place-link"
                key={place}
                href={
                  directionsUrl ||
                  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("HM6W+XWQ Anegudde, Karnataka")}&destination=${encodeURIComponent(`${place}, Karnataka`)}`
                }
                target="_blank"
                rel="noreferrer"
                aria-label={`Get directions from IndiraBalaKrishna to ${place}`}
              >
                <span>{place}</span>
                <b>{detail}</b>
                <small>Click for directions from IndiraBalaKrishna</small>
              </a>
            ))}
          </div>

          <div className="address">
            <div>
              <label>FIND INDIRABALAKRISHNA</label>
              <h3>HM6W+XWQ Anegudde, Karnataka</h3>
              <p>
                Just 200 metres from the NH66 Bus Stop for easy local
                connectivity.
              </p>
            </div>

            <a
              className="button"
              href="https://maps.app.goo.gl/Qn2SXX9HnSopmcbx5"
              target="_blank"
            >
              Open Google Maps ↗
            </a>
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <label>WE'RE HERE TO HELP</label>
            <h2>
              Questions or bookings?
              <br />
              <i>Talk to us.</i>
            </h2>
            <p>
              Call or WhatsApp us for room availability, rates and booking
              assistance.
            </p>
          </div>

          <div className="contactlinks">
            <a href={`tel:${phone}`}>
              ☎{" "}
              <span>
                <small>CALL FOR ENQUIRIES</small>
                {display}
              </span>{" "}
              ↗
            </a>
            <a href={wa()} target="_blank">
              ◉{" "}
              <span>
                <small>WHATSAPP US</small>
                Send a message
              </span>{" "}
              ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <b>INDIRABALAKRISHNA</b>
        <span>
          Anegudde, Karnataka · {display}
        </span>
        <span>© {new Date().getFullYear()} IndiraBalaKrishna</span>
      </footer>

      <a className="float" href={wa()} target="_blank">
        ◉
      </a>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
