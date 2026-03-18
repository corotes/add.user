const btn = document.getElementById('btn');
const nameinput = document.getElementById('name');
const msg = document.getElementById('msg');
btn.addEventListener('click',async() => {
    const name= nameinput.value;
    const res = await fetch('http://localhost:3000/users', {
        method: 'post',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify ({ name })
    });
    const data = await res.json();
    msg.textContent = data.message;
});