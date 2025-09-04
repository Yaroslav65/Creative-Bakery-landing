window.addEventListener("hashchange", () => {
  if (window.location.hash === "#menu") {
    document.body.classList.add("page__body--with-menu");
  } else {
    document.body.classList.remove("page__body--with-menu");
  }
});


const target = document.querySelector("#count1");

const counterAnim = (qSelector, start = 0, end, duration = 1000) => {
  const target = document.querySelector(qSelector);
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    target.innerText = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
};

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

const options = {
  threshold: 0,
};

const observer = new IntersectionObserver(callback, options);
observer.observe(target);

function callback(entries, observer) {
  if (entries[0].isIntersecting) {
    observer.disconnect();
  }

  counterAnim("#count1", 1990, 2015, 2000);
  counterAnim("#count2", 0, 23, 2000);
  counterAnim("#count3", 0, 155, 2000);
  counterAnim("#count4", 0, 10, 2000);
}
