document.getElementById('btn').addEventListener('click', () => {
  const prompt = document.getElementById('q').value

  fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  })
    .then(res => res.json())
    .then(data => { document.getElementById('ans').textContent = data.reply || data.error })
    .catch(() => { document.getElementById('ans').textContent = '❌ 오류 발생' })
})
