import React, { useState, useEffect } from 'react'
import './index.css'

function App() {
  var [fbs, setFbs] = useState([])
    var [fData, setFData] = useState({
      sName: '',
        sub: '',
      fbTxt: ''
    })
  var [ld, setLd] = useState(false)

    useEffect(function() {
      getFbs()
    }, [])

  async function getFbs() {
      try {
        var res = await fetch('http://localhost:5000/api/feedback')
          var d = await res.json()
        setFbs(d)
      } catch (e) {
          console.log('error fetching')
      }
  }

    async function sub(e) {
      e.preventDefault()
        setLd(true)
      try {
          var res = await fetch('http://localhost:5000/api/feedback', {
              method: 'POST',
            headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(fData)
          })
            if (res.ok) {
              setFData({ sName: '', sub: '', fbTxt: '' })
                getFbs()
            }
        } catch (err) {
            console.log('failed')
        } finally {
          setLd(false)
        }
    }

  function chg(e) {
      setFData({ ...fData, [e.target.name]: e.target.value })
  }

    return (
      <div className="wrp">
        <header className="hdr">
      <h1>Feedback Collection System</h1>
        <p>Share your feedback to help us improve</p>
      </header>

      <main className="mn">
        <section className="f-sec">
      <h2>Submit Your Feedback</h2>
        <form onSubmit={sub}>
      <div className="f-grp">
        <label>Student Name</label>
      <input type="text" name="sName" value={fData.sName} onChange={chg} required />
        </div>
      <div className="f-grp">
        <label>Subject</label>
      <select name="sub" value={fData.sub} onChange={chg} required>
        <option value="">Select a subject</option>
      <option value="UI/UX">UI/UX</option>
        <option value="OPERATING SYSTEM">OPERATING SYSTEM</option>
      <option value="DESIGN ANALYSIS OF ALGORITHMS">DESIGN ANALYSIS OF ALGORITHMS</option>
        <option value="IMAGE AND VIDEO PROCESSING">IMAGE AND VIDEO PROCESSING</option>
      <option value="DATA STRUCTURES">DATA STRUCTURES</option>
        <option value="SOFTWARE ENGINEERING">SOFTWARE ENGINEERING</option>
      <option value="FULL STACK">FULL STACK</option>
        </select>
      </div>
        <div className="f-grp">
      <label>Feedback</label>
        <textarea name="fbTxt" value={fData.fbTxt} onChange={chg} rows="5" required />
      </div>
        <button type="submit" disabled={ld} className="s-btn">Submit Feedback</button>
      </form>
        </section>

      <section className="fb-sec">
        <h2>Recent Feedback Entries</h2>
      {fbs.length === 0 ? (
          <p className="n-fb">No feedback submitted yet.</p>
      ) : (
          <div className="fb-grd">
        {fbs.map(function(f, idx) {
            return (
                <div key={idx} className="fb-crd">
              <div className="c-hdr">
                <h3>{f.sName}</h3>
              <span className="s-bdg">{f.sub}</span>
                </div>
              <p className="f-txt">{f.fbTxt}</p>
                <div className="c-ftr">
              <small>{new Date(f.cAt).toLocaleDateString()}</small>
                </div>
              </div>
            )
        })}
          </div>
      )}
        </section>
      </main>

      <footer className="ftr">
        <p>made by Atharva Zope(123B1D067)</p>
      </footer>
        </div>
    )
}

export default App