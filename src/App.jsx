import { useEffect, useRef, useState } from 'react'
import topics from './data/topics.json'
import './App.css'

function TopicList({ onSelect }) {
  return (
    <>
      <section className="intro">
        <div>
          <h1>Luyện gõ<br />tiếng Anh<span>.</span></h1>
          <p>Dịch câu tiếng Việt sang tiếng Anh.<br className="desktop-break" /> Nhấn Enter để xem đáp án và chuyển câu.</p>
        </div>
        <div className="key-art" aria-hidden="true">
          <span className="key-art-shadow" />
          <kbd><span>↵</span>Enter</kbd>
        </div>
      </section>

      <section className="topics" aria-labelledby="topics-heading">
        <h2 id="topics-heading">Chọn chủ đề</h2>
        <ul className="topic-list">
          {topics.map((topic, index) => (
            <li key={topic.id}>
              <button className="topic-card" onClick={() => onSelect(index)}>
                <span className="day">Day {index + 1}</span>
                <span className="topic-title">{topic.title}</span>
                <span className="topic-focus">{topic.focus}</span>
                <span className="topic-count">{topic.sentences.length} câu</span>
                <span className="topic-arrow" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Practice({ topic, day, onBack }) {
  const [index, setIndex] = useState(0)
  const [draft, setDraft] = useState('')
  const [revealed, setRevealed] = useState(false)
  const input = useRef(null)
  const completion = useRef(null)
  const sentence = topic.sentences[index]

  useEffect(() => {
    if (sentence) {
      input.current.focus()
    } else {
      completion.current.focus()
    }
  }, [index, sentence])

  function openSentence(nextIndex) {
    setIndex(nextIndex)
    setDraft('')
    setRevealed(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (revealed) {
      openSentence(index + 1)
      return
    }

    setRevealed(true)
    input.current.focus()
  }

  function handleEnter(event) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return

    event.preventDefault()
    if (!event.repeat) event.currentTarget.requestSubmit()
  }

  return (
    <section className="practice" aria-labelledby="practice-heading">
      <button className="back" onClick={onBack}><span aria-hidden="true">←</span> Tất cả chủ đề</button>
      <span className="day">Day {day}</span>
      <h1 id="practice-heading">{topic.title}</h1>

      {sentence ? (
        <>
          <div className="progress">
            <span>Câu {index + 1} / {topic.sentences.length}</span>
            <progress aria-label="Tiến độ bài luyện" value={index + Number(revealed)} max={topic.sentences.length} />
          </div>

          <form className="exercise" onSubmit={handleSubmit} onKeyDown={handleEnter}>
            <div className="prompt">
              <span className="field-label">Tiếng Việt</span>
              <p id="sentence-prompt">{sentence.vi}</p>
            </div>

            <div className="response">
              <label className="field-label" htmlFor="translation">Bản dịch của bạn</label>
              <input
                ref={input}
                id="translation"
                lang="en"
                type="text"
                placeholder="Gõ câu tiếng Anh…"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                readOnly={revealed}
                aria-describedby="sentence-prompt"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />

              <div aria-live="polite">
                {revealed && (
                  <div className="answer">
                    <span className="field-label">Đáp án mẫu</span>
                    <p lang="en">{sentence.en}</p>
                  </div>
                )}
              </div>

              <div className="exercise-actions">
                <span className="shortcut">Phím <kbd>Enter ↵</kbd></span>
                <button className="primary" type="submit">
                  {revealed ? (index + 1 === topic.sentences.length ? 'Hoàn thành' : 'Câu tiếp theo') : 'Xem đáp án'}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </form>
        </>
      ) : (
        <div className="completion">
          <span className="completion-icon" aria-hidden="true">✓</span>
          <h2 ref={completion} tabIndex={-1}>Hoàn thành chủ đề!</h2>
          <p>Bạn đã xem đáp án của cả {topic.sentences.length} câu.</p>
          <div className="completion-actions">
            <button className="primary" onClick={() => openSentence(0)}>Luyện lại <span aria-hidden="true">↻</span></button>
            <button className="secondary" onClick={onBack}>Về danh sách</button>
          </div>
        </div>
      )}
    </section>
  )
}

function App() {
  const [topicIndex, setTopicIndex] = useState(null)
  const heading = useRef(null)

  useEffect(() => {
    if (topicIndex === null) heading.current.focus()
  }, [topicIndex])

  return (
    <div className="shell">
      <header className="site-header">
        <div className="container">
          <button className="wordmark" onClick={() => setTopicIndex(null)}>
            <span className="brand-mark" aria-hidden="true">Aa</span>
            Let’s Learn English
          </button>
        </div>
      </header>

      <main className="container" ref={heading} tabIndex={-1}>
        {topicIndex === null ? (
          <TopicList onSelect={setTopicIndex} />
        ) : (
          <Practice topic={topics[topicIndex]} day={topicIndex + 1} onBack={() => setTopicIndex(null)} />
        )}
      </main>
    </div>
  )
}

export default App
