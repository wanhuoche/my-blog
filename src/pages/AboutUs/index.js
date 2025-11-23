const AboutUs = () => {
    return(
        // <div style={{ display:'flex', flexDirection:'column'  }}>
        //     <span>github仓库网址:</span>
        //         <a href="https://github.com/wanhuoche/myBlog">https://github.com/wanhuoche/myBlog</a>
            
        //     <span>QQ邮箱:1873857667@qq.com</span>
        //     <span>Gmail:</span>
        // </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
            <span>
                github仓库网址:{" "}
                <a href="https://github.com/wanhuoche/myBlog" 
                style={{ textDecoration: "none", color: "orange" }}>
                 https://github.com/wanhuoche/myBlog
                </a>
            </span>
            <span>QQ邮箱: 1873857667@qq.com</span>
            <span>Gmail: anniecassidyc@gmail.com</span>
        </div>
    )
}

export default AboutUs