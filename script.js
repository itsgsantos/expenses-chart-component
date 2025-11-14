const info = document.querySelector('#info');
const ulWeek = document.createElement('ul');
info.appendChild(ulWeek);

async function spending(url) {
  try {
    const response = await fetch(url);
    const json = await response.json();
    const spendingInfo = json;

    let jsonAmountArray = [];

    for (let i = 0; i < json.length; i++) {
      jsonAmountArray.push(json[i].amount);
    }

    const maxAmountValue = Math.max(...jsonAmountArray);

    spendingInfo.forEach((spend) => {
      let spanSpend = document.createElement('span');
      let divSpendWrapper = document.createElement('div');

      divSpendWrapper.classList.add('chart__spend-wrapper');

      const liWeek = document.createElement('li');
      const spanDay = document.createElement('span');

      spanDay.innerText = spend.day;

      ulWeek.classList.add('chart__wrapper-week');
      ulWeek.appendChild(liWeek);

      liWeek.classList.add('chart__week');
      liWeek.appendChild(divSpendWrapper);

      spanSpend.classList.add('chart__spend');
      spanSpend.innerText = spend.amount;

      spanDay.classList.add('chart__day');

      liWeek.appendChild(spanDay);

      divSpendWrapper.appendChild(spanSpend);
      divSpendWrapper.style.height = spend.amount * 2 + 'px';

      if (+spanSpend.innerText === maxAmountValue) {
        spanSpend.parentElement.classList.add('max');
      }

      function toggleSpend({ currentTarget, type }) {
        const spend = currentTarget.children[0].classList;
        type === 'mouseenter' ? spend.add('show') : spend.remove('show');
      }

      ['mouseenter', 'mouseout'].forEach((userEvent) => {
        divSpendWrapper.addEventListener(userEvent, toggleSpend);
      });
    });
  } catch {
    alert('Error');
  }
}

spending('./data.json');
