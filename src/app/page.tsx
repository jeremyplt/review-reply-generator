'use client';

import { useState, useMemo } from 'react';

type Tone = 'professional' | 'friendly' | 'empathetic' | 'grateful';
type ReviewType = 'positive' | 'bug-report' | 'feature-request' | 'complaint' | 'confused';

const TEMPLATES: Record<ReviewType, Record<Tone, string[]>> = {
  'positive': {
    professional: [
      'Thank you for your wonderful review, {name}! We\'re thrilled to hear that {feature} has been valuable to you. Your support means a lot to our team.',
      'We appreciate your kind words, {name}! It\'s great to know that you\'re enjoying {feature}. We\'ll keep working hard to make {app} even better.',
    ],
    friendly: [
      'Hey {name}! 😊 Thanks so much for the amazing review! We\'re so happy you love {feature}. Made our day!',
      'Wow, thanks {name}! 🎉 Reviews like yours keep us going. So glad {feature} is working great for you!',
    ],
    empathetic: [
      'Thank you so much, {name}! It means the world to us knowing that {feature} is making a difference in your learning journey. We built {app} with people like you in mind.',
      '{name}, your review truly touched us. Knowing that {feature} helps you is exactly why we do this. Thank you for being part of our community!',
    ],
    grateful: [
      'We\'re deeply grateful for your review, {name}! Your feedback about {feature} motivates us every day. Thank you for choosing {app}!',
      '{name}, thank you from the bottom of our hearts! Every review like yours reminds us why we built {app}. So glad {feature} resonates with you.',
    ],
  },
  'bug-report': {
    professional: [
      'Thank you for reporting this, {name}. We\'re aware of the issue with {feature} and our team is actively working on a fix. We expect to resolve this in our next update.',
      'We appreciate you bringing this to our attention, {name}. Our engineering team has been notified about the {feature} issue. We\'ll have a fix ready soon.',
    ],
    friendly: [
      'Hey {name}! Thanks for letting us know about this 🙏 We\'re on it! The {feature} issue should be fixed in our next update. Hang tight!',
      'Oops! Sorry about that, {name}. We\'re already working on fixing the {feature} issue. Stay tuned for the next update!',
    ],
    empathetic: [
      'We completely understand your frustration, {name}, and we\'re sorry about the issue with {feature}. This isn\'t the experience we want for you. Our team is prioritizing this fix.',
      '{name}, we hear you and we\'re sorry. Issues like the one with {feature} aren\'t acceptable to us either. We\'re working urgently to fix this.',
    ],
    grateful: [
      'Thank you for taking the time to report this, {name}. Bug reports like yours help us improve {app} for everyone. The {feature} issue is being fixed as we speak.',
      'We\'re grateful you told us about this, {name}. Your feedback about {feature} helps us build a better app. Fix is on the way!',
    ],
  },
  'feature-request': {
    professional: [
      'Thank you for the suggestion, {name}! Adding {feature} is something we\'ve been considering. We\'ll add it to our roadmap for evaluation.',
      'Great idea, {name}! We appreciate feature requests like this. We\'ll discuss adding {feature} with our product team.',
    ],
    friendly: [
      'Love this idea, {name}! 💡 {feature} would be awesome. We\'ll definitely look into it for a future update!',
      'Oh that\'s a cool suggestion, {name}! Adding {feature} to our list. Can\'t promise a timeline but it\'s noted!',
    ],
    empathetic: [
      'We totally understand why you\'d want {feature}, {name}. It would definitely enhance the experience. We\'ll seriously consider adding it.',
      '{name}, that\'s a thoughtful request. We can see how {feature} would make {app} better for you. It\'s on our radar now.',
    ],
    grateful: [
      'Thank you for this thoughtful suggestion, {name}! Ideas like {feature} from our users help shape the future of {app}. Much appreciated!',
      'We\'re grateful for users like you, {name}! Your suggestion about {feature} is exactly the kind of feedback that makes {app} better.',
    ],
  },
  'complaint': {
    professional: [
      'We sincerely apologize for your experience, {name}. The issue with {feature} doesn\'t meet our standards. Please reach out to support@{app}.com so we can resolve this personally.',
      'Thank you for your honest feedback, {name}. We take concerns about {feature} seriously and are committed to making things right. Our team is on it.',
    ],
    friendly: [
      'Hey {name}, we\'re really sorry about this 😞 The {feature} situation isn\'t what we want for you. Can you email us at support? We\'d love to make it right!',
      'Ugh, sorry {name}! That\'s not cool. We want {app} to be great for you. Drop us a line at support and we\'ll sort this out personally.',
    ],
    empathetic: [
      '{name}, we completely understand your frustration and we\'re truly sorry. The experience you had with {feature} is not acceptable. Please know we\'re listening and working to fix this.',
      'We hear you, {name}, and your frustration is completely valid. We failed to deliver on {feature} and we own that. We\'re committed to doing better.',
    ],
    grateful: [
      'Thank you for being honest with us, {name}. Even tough feedback about {feature} helps us improve. We\'re taking action on this and hope to earn back your trust.',
      '{name}, we appreciate you taking the time to share this. Your feedback about {feature}, while hard to hear, is exactly what we need to get better.',
    ],
  },
  'confused': {
    professional: [
      'Thank you for reaching out, {name}. We\'d be happy to help you with {feature}. Please visit our help center or email support@{app}.com for step-by-step guidance.',
      'We appreciate your feedback, {name}. {feature} can be accessed through [brief instruction]. For more details, our support team is always happy to help.',
    ],
    friendly: [
      'Hey {name}! No worries, {feature} can be a bit confusing at first. Here\'s a quick tip: [instruction]. Feel free to reach out if you need more help! 😊',
      '{name}, totally understandable! To use {feature}, just [instruction]. If you\'re still stuck, hit us up at support - we\'re happy to walk you through it!',
    ],
    empathetic: [
      'We understand the confusion, {name}, and we\'re sorry {feature} wasn\'t intuitive enough. We\'re working on making it clearer. In the meantime, here\'s how to use it: [instruction].',
      '{name}, you\'re not alone in finding {feature} confusing - we appreciate you telling us. We\'re improving the UX. For now, try [instruction].',
    ],
    grateful: [
      'Thank you for the feedback, {name}! Knowing that {feature} needs better explanation helps us improve. Here\'s how it works: [instruction]. We\'ll make the app clearer!',
      'We\'re grateful you brought this up, {name}. Making {feature} more intuitive is now a priority for us. Quick guide: [instruction].',
    ],
  },
};

function Star({ filled }: { filled: boolean }) {
  return <span style={{ color: filled ? '#f59e0b' : '#333', fontSize: 20 }}>★</span>;
}

export default function Home() {
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState('');
  const [appName, setAppName] = useState('Shinobi');
  const [feature, setFeature] = useState('');
  const [reviewType, setReviewType] = useState<ReviewType>('positive');
  const [tone, setTone] = useState<Tone>('friendly');

  const replies = useMemo(() => {
    const templates = TEMPLATES[reviewType]?.[tone] || [];
    return templates.map(t => 
      t.replace(/\{name\}/g, reviewerName || 'there')
       .replace(/\{app\}/g, appName || 'our app')
       .replace(/\{feature\}/g, feature || 'our app')
    );
  }, [reviewType, tone, reviewerName, appName, feature]);

  const [copied, setCopied] = useState<number | null>(null);
  const copy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>⭐ Review Reply Generator</h1>
      <p style={{ color: '#888', marginBottom: 24 }}>Generate professional replies to App Store reviews</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div>
          <h3 style={{ fontSize: 14, color: '#888', marginTop: 0 }}>Review Details</h3>
          
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Rating</label>
            <div>{[1,2,3,4,5].map(s => <span key={s} onClick={() => setRating(s)} style={{ cursor: 'pointer' }}><Star filled={s <= rating} /></span>)}</div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Reviewer Name</label>
            <input value={reviewerName} onChange={e => setReviewerName(e.target.value)} placeholder="User123"
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#111', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginTop: 4 }} />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Feature/Topic</label>
            <input value={feature} onChange={e => setFeature(e.target.value)} placeholder="e.g., offline mode, dark theme"
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#111', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginTop: 4 }} />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>App Name</label>
            <input value={appName} onChange={e => setAppName(e.target.value)}
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#111', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginTop: 4 }} />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Review Type</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
              {(['positive', 'bug-report', 'feature-request', 'complaint', 'confused'] as ReviewType[]).map(t => (
                <button key={t} onClick={() => setReviewType(t)}
                  style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${reviewType === t ? '#3b82f6' : '#333'}`, background: reviewType === t ? '#3b82f620' : '#111', color: reviewType === t ? '#3b82f6' : '#888', cursor: 'pointer', fontSize: 12 }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Tone</label>
            <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
              {(['professional', 'friendly', 'empathetic', 'grateful'] as Tone[]).map(t => (
                <button key={t} onClick={() => setTone(t)}
                  style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${tone === t ? '#22c55e' : '#333'}`, background: tone === t ? '#22c55e20' : '#111', color: tone === t ? '#22c55e' : '#888', cursor: 'pointer', fontSize: 12 }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888' }}>Original Review (optional)</label>
            <textarea value={review} onChange={e => setReview(e.target.value)} rows={4} placeholder="Paste the review here..."
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#111', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginTop: 4, resize: 'vertical' }} />
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: 14, color: '#888', marginTop: 0 }}>Generated Replies</h3>
          {replies.map((reply, i) => (
            <div key={i} style={{ background: '#111', borderRadius: 8, padding: 14, marginBottom: 8, border: '1px solid #222', position: 'relative' }}>
              <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0, color: '#ddd' }}>{reply}</p>
              <button onClick={() => copy(reply, i)}
                style={{ position: 'absolute', top: 8, right: 8, padding: '4px 8px', borderRadius: 4, border: '1px solid #333', background: copied === i ? '#22c55e20' : '#1a1a2e', color: copied === i ? '#22c55e' : '#888', cursor: 'pointer', fontSize: 11 }}>
                {copied === i ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          ))}
          <div style={{ background: '#111', borderRadius: 8, padding: 12, border: '1px solid #222', marginTop: 16 }}>
            <h4 style={{ fontSize: 12, color: '#888', marginTop: 0, marginBottom: 8 }}>💡 Best Practices</h4>
            <ul style={{ fontSize: 11, color: '#aaa', lineHeight: 1.8, paddingLeft: 16, margin: 0 }}>
              <li>Always personalize - use the reviewer's name</li>
              <li>Address specific points from their review</li>
              <li>Keep it under 500 characters for readability</li>
              <li>For negative reviews, never be defensive</li>
              <li>Include a call to action (email support, check update)</li>
              <li>Respond within 24-48 hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
