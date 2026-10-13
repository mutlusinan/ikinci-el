import { Link, useNavigate } from "react-router";
import { Formik, ErrorMessage } from "formik";
import { supabase } from "../../lib/supabase";
import clsx from "clsx";

import logo from "../../img/loginLogo.png";

import { SigninSchema } from "../../constants/yupSchema";
import { signinErrorNotify } from "../../constants/toastifyNotify";

function SigninComp() {
  const navigate = useNavigate();

  async function signin(email, password) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    // Kayıtlı e-postada Supabase hata yerine kimliği boş bir kullanıcı döner.
    if (error || !data.user?.identities?.length) {
      signinErrorNotify();
      return;
    }
    navigate("/");
  }

  return (
    <>
      <div id="loginRight">
        <img src={logo} alt="logo" id="loginLogo" />
        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          onSubmit={(auth) => {
            signin(auth.email, auth.password);
          }}
          validationSchema={SigninSchema}
          validateOnChange={false}
        >
          {({ values, handleChange, handleSubmit, errors }) => (
            <form id="loginBlock" onSubmit={handleSubmit}>
              <div>
                <div id="girisYap">Üye Ol</div>
                <div id="girisAlt">Fırsatlardan yararlanmak için üye ol!</div>
              </div>
              <div className="loginInput">
                <p>Email</p>
                <input
                  className={clsx({ inputError: !!errors.email })}
                  type="email"
                  placeholder="Email@example.com"
                  onChange={handleChange}
                  value={values.email}
                  name="email"
                />
                <div className="loginValidation">
                  <ErrorMessage name="email" />
                </div>
              </div>
              <div className="loginInput">
                <p>Şifre</p>
                <input
                  className={clsx({ inputError: !!errors.password })}
                  type="password"
                  onChange={handleChange}
                  value={values.password}
                  name="password"
                />
                <div className="loginValidation">
                  <ErrorMessage name="password" />
                </div>
              </div>
              <button type="submit">
                Üye Ol
              </button>
              <div id="loginDirectly">
                Hesabın var mı? <Link to="/login">Giriş Yap</Link>
              </div>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default SigninComp;
