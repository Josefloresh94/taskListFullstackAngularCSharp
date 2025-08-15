using System.ComponentModel.DataAnnotations;

namespace ToDo.Models
{
    public class CreateTaskRequest
    {
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;
        [MaxLength(1000)]
        public string? Description { get; set; }
        public DateTime? DueDate { get; set; }
    }
}
