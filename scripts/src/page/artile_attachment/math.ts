const MATHJAX_SCRIPT_URL = 'https://cdn.gloxina.com/sakurairo/tex.js'
const MATHJAX_FONT_URL = 'https://cdn.gloxina.com/sakurairo/MathJax'

let mathjaxLoadPromise: Promise<void> | null = null

function loadMathJaxScript(): Promise<void> {
    if (mathjaxLoadPromise) {
        return mathjaxLoadPromise
    }
    mathjaxLoadPromise = new Promise<void>((resolve, reject) => {
        const existing = document.getElementById('iro-mathjax-script') as HTMLScriptElement | null
        if (existing) {
            resolve()
            return
        }
        const script = document.createElement('script')
        script.id = 'iro-mathjax-script'
        script.src = MATHJAX_SCRIPT_URL
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => {
            script.remove()
            mathjaxLoadPromise = null
            reject(new Error('MathJax 加载失败'))
        }
        document.head.appendChild(script)
    })
    return mathjaxLoadPromise
}

export default async function math() {
    if (_iro.theme_mathjax &&
        (
            document.getElementsByTagName('math').length > 0 ||
            document.querySelector('article > div.entry-content')?.textContent.match(/(?:\$|\\\(|\\\[|\\begin\{.*?})/)
        )
    ) {
        if (!('MathJax' in window)) {
            const mathjaxConfig = {
                tex: {
                    inlineMath: [['$', '$'], ['\\(', '\\)']]
                },
                startup: {
                    typeset: false,           // Perform initial typeset?
                },
                chtml: {
                    fontURL: MATHJAX_FONT_URL,
                    mathmlSpacing: true       // true for MathML spacing rules, false for TeX rules
                }
            }
            //@ts-ignore
            window.MathJax = mathjaxConfig
        }
        await loadMathJaxScript()
        //@ts-ignore
        if (window.MathJax?.startup?.promise) {
            //@ts-ignore
            await window.MathJax.startup.promise
        }
        //@ts-ignore
        if (typeof window.MathJax?.typesetPromise === 'function') {
            //@ts-ignore
            await window.MathJax.typesetPromise()
        }
    }
}