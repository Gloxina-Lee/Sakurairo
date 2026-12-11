import { isMobile } from "./mobile"
/**
 * 根据滚动位置调整UI显示
 */
export default function scrollHandler() {
    const changskin = document.querySelector<HTMLElement>("#changskin")
    const mb_to_top = document.querySelector<HTMLElement>("#moblieGoTop")
    const common = (scrollTop: number) => {
        //NH
        const cssText = scrollTop > 20 ? "scale(1)" : "scale(0)"
        if (mb_to_top) mb_to_top.style.transform = cssText;
        if (changskin) changskin.style.transform = cssText;
    }

    if (isMobile()) {
        const smallScreenHandler = () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
            common(scrollTop)
        }
        window.addEventListener("scroll", smallScreenHandler)
    } else {
        const cached = document.getElementById('bar')
        const recalcuScrollbar = (scrollTop: number) => {
            const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight
            const result = Math.round(scrollTop / (scrollHeight - window.innerHeight) * 100)
            if (cached) cached.style.width = result + '%';
        }
        const largeScreenHandler = () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
            recalcuScrollbar(scrollTop)
            common(scrollTop)
        }
        window.addEventListener("scroll", largeScreenHandler)
    }
}
//pjax.complete ready
/* function NH() {
    const header_thresold = 0,
        siteHeader = document.querySelector(".site-header")
    window.addEventListener("scroll", () => {
        const scrollTop = document.documentElement.scrollTop || window.pageYOffset;
        if (scrollTop > header_thresold) {
            siteHeader.classList.add("yya");
        } else {
            siteHeader.classList.remove("yya");
        }
    })
    //     $(window).scroll(function () {
    //         var s = $(document).scrollTop(),
    //             cached = $('.site-header');
    //         if (s == h1) {
    //             cached.removeClass('yya');
    //         }
    //         if (s > h1) {
    //             cached.addClass('yya');
    //         }
    // });
} */
//ready
/* function GT() {
    const mb_to_top = document.querySelector("#moblieGoTop"),
        changskin = document.querySelector("#changskin");
    window.addEventListener("scroll", debounce(() => {
        const scroll = document.documentElement.scrollTop || document.body.scrollTop;
        const cssText = scroll > 20 ? "scale(1)" : "scale(0)"
        mb_to_top.style.transform = cssText;
        changskin.style.transform = cssText;
    }))
    mb_to_top.onclick = topFunction
}

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
} */
