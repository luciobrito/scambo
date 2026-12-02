using System.Data.Common;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScamboApi.DTOs;
using ScamboApi.Enums;
using ScamboApi.Models;
using ScamboApi.Services;
namespace ScamboApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnuncioController(ScamboContext db, IServicoArmazenamento servicoArmazenamento) : ControllerBase
{
    private readonly ScamboContext _db = db;
    private readonly int _userId;
    private readonly IServicoArmazenamento _servicoArmazenamento = servicoArmazenamento;

    [Authorize]
    [HttpGet]
    public IActionResult ObterTodos()
    {
        var anuncios = _db.Anuncios.Include(a => a.Anunciante).ToList();
        return Ok(anuncios);
    }
    [HttpGet("{id}")]
    public IActionResult ObterPorId(int id)
    {
        return Ok($"Detalhes do anuncio ID {id}");
    }
    [HttpPost]
    [Authorize]
    [RequestSizeLimit(10*1024*1024)]
    public IActionResult CriarAnuncio([FromForm] NovoAnuncioDTO novoAnuncio)
    {
        Anuncio anuncio = new Anuncio(novoAnuncio);
        Usuario user = _db.Usuarios.Find(int.Parse (User.Claims.FirstOrDefault(x => x.Type ==ClaimTypes.NameIdentifier)?.Value ?? "0"));
        anuncio.Anunciante = user;
        string nomeArquivo = _servicoArmazenamento.EnviarArquivo(novoAnuncio.Imagem);
        anuncio.UrlImagem = nomeArquivo;
        anuncio.Status = "Disponível";
        _db.Anuncios.Add(anuncio);
        _db.SaveChanges();
        return Created("", novoAnuncio);
    }
    [HttpPut("{id}")]
    public IActionResult AtualizarAnuncio(int id, [FromBody] Anuncio anuncioAtualizado)
    {
        return Ok($"Anuncio com ID {id} atualizado");
    }
    [HttpDelete("{id}")]
    public IActionResult DeletarAnuncio(int id)
    {
        return NoContent();
    }
}
