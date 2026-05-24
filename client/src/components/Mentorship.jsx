import { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../api/axios';
import './Mentorship.css';

const COUNTRIES = ['Ghana','Nigeria','Kenya','Rwanda','Uganda','Ethiopia','Tanzania','Senegal','Cameroon','South Africa','Zimbabwe','Zambia','Côte d\'Ivoire','Mali','Sierra Leone','Other'];
const GUIDANCE_AREAS = ['Scholarship Applications','UK University Admissions','US University Admissions','Canadian University Admissions','Online Degree Programmes','Student Visa Process','Personal Statement Writing','Career Development'];
const EXPERTISE_AREAS = ['UK University Admissions','Scholarship Applications','US Admissions','Canadian Admissions','Online Learning','Visa & Immigration','Career in Academia','Career in Development Sector'];

const STEPS = [
  { n: '1', title: 'Sign Up as a Mentor or Mentee', body: 'Complete a short profile outlining your goals, experience, and availability. Takes under 3 minutes.' },
  { n: '2', title: 'Get Matched Intelligently', body: 'We pair mentees with mentors based on academic interest, country of origin, and programme goals.' },
  { n: '3', title: 'Meet Virtually, Grow Together', body: 'Monthly virtual sessions, shared resources, application reviews, and lifelong professional connections.' },
  { n: '4', title: 'Pay It Forward', body: 'Once you\'ve succeeded, give back by mentoring the next generation of African scholars.' },
];

export default function Mentorship() {
  const [tab, setTab] = useState('mentee');
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const [menteeForm, setMenteeForm] = useState({ first_name:'', last_name:'', email:'', country:'', guidance_area:'', about:'' });
  const [mentorForm, setMentorForm] = useState({ first_name:'', last_name:'', email:'', role:'', expertise:'', availability:'2–4 hours/month', story:'' });

  const submit = async (type) => {
    setLoading(true);
    try {
      const body = type === 'mentee' ? menteeForm : mentorForm;
      await api.post(`/mentorship/${type}`, body);
      setSuccess(type);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="mentorship" className="mentorship">
      <div className="container">
        <div className="mentorship-grid">
          <div className="fade-in">
            <span className="section-label">Mentorship Programme</span>
            <h2 className="section-title">Connect with Those Who've Been There</h2>
            <p className="section-subtitle">Our mentorship platform pairs African students with alumni and professionals who know the journey from the inside.</p>
            <div className="steps">
              {STEPS.map(({ n, title, body }) => (
                <div className="step fade-in" key={n}>
                  <div className="step-n">{n}</div>
                  <div><h4>{title}</h4><p>{body}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-wrap fade-in">
            {success ? (
              <div className="success-msg">
                <div className="sicon"><FiCheck size={40} /></div>
                {success === 'mentee' ? (
                  <>
                    <h3>You're on the list!</h3>
                    <p>We'll match you with a mentor within 7–10 days and send you an introduction by email.</p>
                  </>
                ) : (
                  <>
                    <h3>Welcome to AfriPath!</h3>
                    <p>You're now part of our mentor community. We'll be in touch with your first mentee match soon.</p>
                  </>
                )}
              </div>
            ) : (
              <>
                <div className="form-tabs">
                  <button className={`ftab2${tab === 'mentee' ? ' active' : ''}`} onClick={() => setTab('mentee')}>I Need a Mentor</button>
                  <button className={`ftab2${tab === 'mentor' ? ' active' : ''}`} onClick={() => setTab('mentor')}>I Want to Mentor</button>
                </div>
                <div className="form-body">
                  {tab === 'mentee' ? (
                    <>
                      <h3 className="form-tit">Find Your Mentor</h3>
                      <p className="form-sub">Get matched with someone who's navigated the path you're on.</p>
                      <div className="frow">
                        <div className="fgroup"><label>First Name</label><input placeholder="Kwame" value={menteeForm.first_name} onChange={e => setMenteeForm({...menteeForm, first_name: e.target.value})} /></div>
                        <div className="fgroup"><label>Last Name</label><input placeholder="Mensah" value={menteeForm.last_name} onChange={e => setMenteeForm({...menteeForm, last_name: e.target.value})} /></div>
                      </div>
                      <div className="fgroup"><label>Email Address</label><input type="email" placeholder="kwame@example.com" value={menteeForm.email} onChange={e => setMenteeForm({...menteeForm, email: e.target.value})} /></div>
                      <div className="fgroup"><label>Country</label>
                        <select value={menteeForm.country} onChange={e => setMenteeForm({...menteeForm, country: e.target.value})}>
                          <option value="">Select your country</option>
                          {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="fgroup"><label>I Need Guidance On</label>
                        <select value={menteeForm.guidance_area} onChange={e => setMenteeForm({...menteeForm, guidance_area: e.target.value})}>
                          <option value="">Select area</option>
                          {GUIDANCE_AREAS.map(a => <option key={a}>{a}</option>)}
                        </select>
                      </div>
                      <div className="fgroup"><label>Tell Us About Yourself</label>
                        <textarea placeholder="Share your academic background and what you're hoping to achieve..." value={menteeForm.about} onChange={e => setMenteeForm({...menteeForm, about: e.target.value})} />
                      </div>
                      <button className="fsub" onClick={() => submit('mentee')} disabled={loading}>{loading ? 'Submitting…' : 'Request a Mentor Match →'}</button>
                    </>
                  ) : (
                    <>
                      <h3 className="form-tit">Become a Mentor</h3>
                      <p className="form-sub">Share your experience and light the way for the next generation.</p>
                      <div className="frow">
                        <div className="fgroup"><label>First Name</label><input placeholder="Adaeze" value={mentorForm.first_name} onChange={e => setMentorForm({...mentorForm, first_name: e.target.value})} /></div>
                        <div className="fgroup"><label>Last Name</label><input placeholder="Okafor" value={mentorForm.last_name} onChange={e => setMentorForm({...mentorForm, last_name: e.target.value})} /></div>
                      </div>
                      <div className="fgroup"><label>Email Address</label><input type="email" placeholder="adaeze@example.com" value={mentorForm.email} onChange={e => setMentorForm({...mentorForm, email: e.target.value})} /></div>
                      <div className="fgroup"><label>Current Role / Institution</label><input placeholder="e.g. PhD Candidate, University of Cambridge" value={mentorForm.role} onChange={e => setMentorForm({...mentorForm, role: e.target.value})} /></div>
                      <div className="fgroup"><label>Area of Expertise</label>
                        <select value={mentorForm.expertise} onChange={e => setMentorForm({...mentorForm, expertise: e.target.value})}>
                          <option value="">Select area</option>
                          {EXPERTISE_AREAS.map(a => <option key={a}>{a}</option>)}
                        </select>
                      </div>
                      <div className="fgroup"><label>Availability</label>
                        <select value={mentorForm.availability} onChange={e => setMentorForm({...mentorForm, availability: e.target.value})}>
                          <option>2–4 hours/month</option><option>4–6 hours/month</option><option>6+ hours/month</option>
                        </select>
                      </div>
                      <div className="fgroup"><label>Your Story</label>
                        <textarea placeholder="Briefly share your journey and what you hope to offer as a mentor..." value={mentorForm.story} onChange={e => setMentorForm({...mentorForm, story: e.target.value})} />
                      </div>
                      <button className="fsub" onClick={() => submit('mentor')} disabled={loading}>{loading ? 'Submitting…' : 'Join as a Mentor →'}</button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
