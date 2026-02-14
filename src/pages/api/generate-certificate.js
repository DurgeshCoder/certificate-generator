import pool from "../../../lib/db";
export default async function handler(req, res) {
  if (req.method == "POST") {
    const { email, mobile_number, technology_id } = req.body;


    
    // check the user exits in database or not

    const userExistsQuery =
      "select * from workshop_students where email_address=? and mobile_number=?";
    const [users] = await pool.query(userExistsQuery, [email, mobile_number]);

    if (users.length == 0) {
      return res
        .status(404)
        .json({ message: "Invalid email or mobile number" });
    }

    //fetch the technology of workshop
    const technologyQuery = "select * from workshop_technology where id=?";
    const [techRows] = await pool.query(technologyQuery, [technology_id]);

    if (techRows.length == 0) {
      return res.status(404).json({ message: "Workshop Technology not found" });
    }

    const checkExistingCertificateQuery =
      "select * from workshop_certificate where user_id=? and technology_id=?";
    const [certRows] = await pool.query(checkExistingCertificateQuery, [
      users[0].id,
      techRows[0].id,
    ]);

    if (certRows.length > 0) {
      return res.status(200).json({
        message: "Certificate already created for this user",
        data: {
          certificateId: certRows[0].certificate_id,
          name: users[0].full_name,
          technology: techRows[0].title,
          workshop_date: techRows[0].workshop_date,
        },
      });
    }

    // cenerate certificate logic

    const generateCertificateQuery =
      "insert into workshop_certificate (user_id, technology_id) values (?, ?)";
    const result = await pool.query(generateCertificateQuery, [
      users[0].id,
      techRows[0].id,
    ]);
    const certi_id = result[0].insertId; // Get the generated certificate ID

    const certificateId = "SUB01000" + certi_id; // Create a certificate ID using the generated ID
    console.log("Certificate generated with ID:", certificateId);

    // update the certificate id in database
    const updateCertificateIdQuery =
      "update workshop_certificate set certificate_id=? where id=?";
    await pool.query(updateCertificateIdQuery, [certificateId, certi_id]);

    // If user exists, generate certificate logic would go here
    const certificateData = {
      name: users[0].full_name,
      certificateId: certificateId,
      technology: techRows[0].title,
    };

    console.log(certificateData);
    res
      .status(200)
      .json({ message: "Certificate generated", data: certificateData });
  }
}
