import { get_gravatar } from './gravatar'

export default function getqqinfo() {
    const i_author = document.querySelector("input#author"),
        i_email = document.querySelector("input#email"),
        i_url = document.querySelector("input#url"),
        gravatar_check = document.querySelector(".gravatar-check"),
        user_avatar_img = document.querySelector("div.comment-user-avatar img");
    if (i_author == null) return;

    if (localStorage.getItem('user_avatar') && localStorage.getItem('user_email')) {
        if (user_avatar_img) {
            user_avatar_img.setAttribute("src", localStorage.getItem('user_avatar'));
        }
        if (i_email) {
            i_email.value = localStorage.getItem('user_email');
        }
        if (gravatar_check) {
            gravatar_check.style.display = "block";
        }
    }

    if (i_email) {
        i_email.addEventListener("blur", function () {
            const emailAddress = i_email.value;
            if (emailAddress != '') {
                const avatarUrl = get_gravatar(emailAddress, 80);
                if (user_avatar_img) {
                    user_avatar_img.setAttribute("src", avatarUrl);
                }
                localStorage.setItem('user_avatar', avatarUrl);
                localStorage.setItem('user_email', emailAddress);
                if (gravatar_check) {
                    gravatar_check.style.display = "block";
                }
            }
        });
    }

    if (i_url) {
        if (localStorage.getItem('user_url')) {
            i_url.value = localStorage.getItem("user_url");
        }
        i_url.addEventListener("blur", function () {
            localStorage.setItem('user_url', i_url.value);
        });
    }

    if (localStorage.getItem('user_author')) {
        i_author.value = localStorage.getItem('user_author');
    }
    i_author.addEventListener("blur", function () {
        localStorage.setItem('user_author', i_author.value);
    });
}
