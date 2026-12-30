import bcrypt from "bcrypt"
import * as Yup from "yup"
import User from "../models/User.js"

class SessionController {
  async store(req, res) {
    const schema = Yup.object({
      email: Yup.string().email().required(),
      password: Yup.string().min(6).required()
    })

    const isValid = await schema.isValid(req.body, { strict: true })

    const messageReturn = () => {
      return res.status(400).json({ messege: "Email or password incorrect!" })
    }

    if (!isValid) {
      messageReturn()
    }

    const { email, password } = req.body

    const UserExisting = await User.findOne({
      where: {
        email
      }
    })

    if (!UserExisting) {
      messageReturn()
    }

    const isPasswordCorrect = await bcrypt.compare(password, UserExisting.password_hash)

    if (!isPasswordCorrect) {
      messageReturn()
    }

    return res.status(200).json({
      user: {
        id: UserExisting.id,
        name: UserExisting.name,
        email: UserExisting.email,
        admin: UserExisting.admin
      }
    })
  }
}

export default new SessionController()
