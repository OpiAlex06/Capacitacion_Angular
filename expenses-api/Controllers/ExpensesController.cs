using Microsoft.AspNetCore.Mvc;
using expenses_api.Models;

namespace expenses_api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExpensesController : ControllerBase
{
    private static readonly List<Expense> _expenses = new()
    {
        new Expense { Id = Guid.NewGuid().ToString(), Description = "Mercado semanal", Price = 120000, Date = "2026-04-01", Category = "comida" },
        new Expense { Id = Guid.NewGuid().ToString(), Description = "Gimnasio mensual", Price = 80000, Date = "2026-04-02", Category = "deporte" },
        new Expense { Id = Guid.NewGuid().ToString(), Description = "Consulta médica", Price = 60000, Date = "2026-04-05", Category = "salud" },
        new Expense { Id = Guid.NewGuid().ToString(), Description = "Pago arriendo", Price = 900000, Date = "2026-04-05", Category = "hogar" },
        new Expense { Id = Guid.NewGuid().ToString(), Description = "Transporte mes", Price = 150000, Date = "2026-04-07", Category = "otros" }
    };

    // GET api/expenses
    [HttpGet]
    public ActionResult<IEnumerable<Expense>> GetAll()
    {
        return Ok(_expenses);
    }

    // GET api/expenses/{id}
    [HttpGet("{id}")]
    public ActionResult<Expense> GetById(string id)
    {
        var expense = _expenses.FirstOrDefault(e => e.Id == id);
        if (expense is null) return NotFound();
        return Ok(expense);
    }

    // POST api/expenses
    [HttpPost]
    public ActionResult<Expense> Create([FromBody] Expense expense)
    {
        expense.Id = Guid.NewGuid().ToString();
        _expenses.Add(expense);
        return CreatedAtAction(nameof(GetById), new { id = expense.Id }, expense);
    }

    // PUT api/expenses/{id}
    [HttpPut("{id}")]
    public ActionResult<Expense> Update(string id, [FromBody] Expense updatedExpense)
    {
        var index = _expenses.FindIndex(e => e.Id == id);
        if (index == -1) return NotFound();

        updatedExpense.Id = id;
        _expenses[index] = updatedExpense;
        return Ok(updatedExpense);
    }

    // DELETE api/expenses/{id}
    [HttpDelete("{id}")]
    public IActionResult Delete(string id)
    {
        var expense = _expenses.FirstOrDefault(e => e.Id == id);
        if (expense is null) return NotFound();

        _expenses.Remove(expense);
        return NoContent();
    }
}
