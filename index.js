import express from 'express';

const app = express(); 

app.get('/', (req, res) => {
  res.render('index.ejs', { message: getGreeting() });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

function getGreeting() {
    const today = new Date();
    if (today.getDay() === 0 || today.getDay() === 6) {
        return 'Be cool today';
    }
    return 'Work hard today';
}
