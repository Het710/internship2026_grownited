import React from 'react'

const ContentComponent = () => {
  return (
    <div style={{border:"3px solid black",height:"200px",margin:"5px"}}>
      <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "20px"
  }}
>
  <div
    style={{
      width: "220px",
      borderRadius: "8px",
      padding: "5px"
    }}
  >
    <img
      src="/assets/Virat_king_kohli.webp"
      alt="No Image Found"
      style={{
        width: "100%",
        height: "180px",
        borderRadius: "6px",
        objectFit: "cover"
      }}
    />
  </div>

  <div style={{
    margin:"3px"
  }}>
 <ul>
        <li><strong>Full Name:</strong> Virat Kohli</li>
        <li><strong>Date of Birth:</strong> 5 November 1988</li>
        <li><strong>Age:</strong> 35 years</li>
        <li><strong>Place of Birth:</strong> Delhi, India</li>
        <li><strong>Nationality:</strong> Indian</li>
        <li><strong>Profession:</strong> International Cricketer</li>
        <li><strong>Role:</strong> Top-order Batsman</li>
        <li><strong>Batting Style:</strong> Right-handed</li>
        <li><strong>Bowling Style:</strong> Right-arm medium</li>
        <li><strong>Teams:</strong> India, Royal Challengers Bangalore (IPL)</li>
    </ul>
  </div>
</div>

    </div>
  )
}

export default ContentComponent