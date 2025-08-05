export const midle = (req, res, next) => {
  try {
    req.text = "testing"
    next();
  } catch (err) {
    console.log(err)
  }
};
