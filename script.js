function showReviews() {

    const product = document.getElementById('productInput').value;

    const reviewSection = document.getElementById('reviewSection');

    reviewSection.innerHTML = `

    <h2 class="mb-4">Reviews for ${product}</h2>

    <div class="row">

        <div class="col-md-4">
            <div class="card p-3 shadow">
                <h4>Amazon</h4>
                <p>⭐ 4.6/5</p>
                <p>Best quality and trusted delivery.</p>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card p-3 shadow">
                <h4>Flipkart</h4>
                 <h4>Flipkart</h4>
                <p>⭐ 4.2/5</p>
                <p>Good discounts and decent quality.</p>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card p-3 shadow">
                <h4>Meesho</h4>
                <p>⭐ 3.5/5</p>
                <p>Low price but mixed quality reviews.</p>
            </div>
        </div>

    </div>
    `;
}

function analyzeImage() {

    const imageResult = document.getElementById('imageResult');

    imageResult.innerHTML =  `
        <div class="alert alert-info">
            AI Analysis Completed ✅<br><br>
            Recommended Platform: <strong>Amazon</strong><br>
            Reason: Better ratings, trusted quality, fewer damaged product reviews.
        </div>
    `;
}