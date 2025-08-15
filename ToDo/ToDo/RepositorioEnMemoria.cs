using ToDo.Models;

namespace ToDo
{
    public class RepositorioEnMemoria
    {
        private List<Tasks> _tasks;

        public RepositorioEnMemoria()
        {
            _tasks = new List<Tasks>
            {
                new Tasks { Id = 1, Title = "Task 1" },
                new Tasks { Id = 2, Title = "Task 2" },
                new Tasks { Id = 3, Title = "Task 3" }
            };
        }

        public List<Tasks> GetAllTasks()
        {
            return _tasks;
        }
    }
}
