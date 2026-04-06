import './Course.css'
function Course() {
    return (
        <>
            <div className='course'><h1>Our Course</h1></div>
            
            <div className="container">
            {/*First Box*/ }
                <div className="card">
                    <div className="card-img">
                    <img src="/web.jpg"/>
                    </div>
                    <h2>Web Development</h2>
                    <div className="rating">⭐⭐⭐⭐☆ <span>(4.5)</span></div>
                    <p>Learn HTML, CSS, JavaScript, React Js, Python and build real projects.</p>
                    <div className="price">₹9,999</div>
                    <button>Enroll Now</button>
                </div>

                {/*Second Box*/ }
                <div className="card">
                    <div className="card-img">
                    <img src="/web.jpg"/>
                    </div>
                    <h2>Web Development</h2>
                    <div className="rating">⭐⭐⭐⭐☆ <span>(4.5)</span></div>
                    <p>Learn HTML, CSS, JavaScript, React Js, Python and build real projects.</p>
                    <div className="price">₹9,999</div>
                    <button>Enroll Now</button>
                </div>

                {/*Third Box*/ }
                <div className="card">
                    <div className="card-img">
                    <img src="/web.jpg"/>
                    </div>
                    <h2>Web Development</h2>
                    <div className="rating">⭐⭐⭐⭐☆ <span>(4.5)</span></div>
                    <p>Learn HTML, CSS, JavaScript, React Js, Python and build real projects.</p>
                    <div className="price">₹9,999</div>
                    <button>Enroll Now</button>
                </div>

                {/*Fourth Box*/ }
                <div className="card">
                    <div className="card-img">
                    <img src="/web.jpg"/>
                    </div>
                    <h2>Web Development</h2>
                    <div className="rating">⭐⭐⭐⭐☆ <span>(4.5)</span></div>
                    <p>Learn HTML, CSS, JavaScript, React Js, Python and build real projects.</p>
                    <div className="price">₹9,999</div>
                    <button>Enroll Now</button>
                </div>
            </div>
        </>
    )
}
export default Course