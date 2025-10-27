const sidebar = document.querySelector('.sidebar');
const opener = document.querySelector('.opener');

const del = () => {
    sidebar.classList.remove('opensidebar', 'closesidebar');
}

const open = () => {
    sidebar.classList.add('opensidebar');
    opener.classList.add('close');
    sidebar.removeEventListener('animationend', del);
}

const close = () => {
    sidebar.classList.add('closesidebar');
    opener.classList.remove('close');
    sidebar.addEventListener('animationend', del);
}

const openOrClose = () => {
    if(sidebar.classList.contains('opensidebar')){
        close();
    } else {
        open();
    }
}

opener.addEventListener('click', openOrClose);