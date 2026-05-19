function App() {
  const student = {
    name:"LEEN ZAREFA", 
    id:"2305028" ,
    college: "كلية الهندسة المعلوماتية"
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <div style={{ 
        border: '3px solid #646cff', 
        padding: '30px', 
        borderRadius: '15px', 
        textAlign: 'right', 
        direction: 'rtl',
        width: '350px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        backgroundColor: '#fff'
      }}>SS
        <h2 style={{ color: '#646cff', textAlign: 'center' }}>بطاقة الطالب الجامعية</h2>
        <hr style={{ borderColor: '#646cff', margin: '20px 0' }} />
        <p style={{ fontSize: '18px' }}><strong>الاسم:</strong> {student.name}</p>
        <p style={{ fontSize: '18px' }}><strong>الرقم الجامعي:</strong> {student.id}</p>
        <p style={{ fontSize: '18px' }}><strong>الكلية:</strong> {student.college}</p>
      </div>
    </div>
  );
}

export default App;