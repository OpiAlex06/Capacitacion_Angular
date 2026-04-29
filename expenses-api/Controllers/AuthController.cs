using Microsoft.AspNetCore.Mvc;
using expenses_api.Models;

namespace expenses_api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    // Usuarios hardcodeados para demo (en producción usar base de datos + hash)
    private static readonly List<(string Username, string Password)> _users = new()
    {
        ("admin", "admin123"),
        ("usuario", "pass123"),
    };

    // POST api/auth/login
    [HttpPost("login")]
    public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
    {
        var user = _users.FirstOrDefault(u =>
            u.Username == request.Username && u.Password == request.Password);

        if (user == default)
            return Unauthorized(new { message = "Usuario o contraseña incorrectos." });

        // Token simple basado en Base64 (solo para demo; en producción usar JWT)
        var rawToken = $"{user.Username}:{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";
        var token = Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes(rawToken));

        return Ok(new LoginResponse
        {
            Token = token,
            Username = user.Username,
        });
    }
}
