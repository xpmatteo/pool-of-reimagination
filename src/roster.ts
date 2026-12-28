import { party, type Member } from './party'

function portrait(element: HTMLElement, id: number) {
  element.style.backgroundPosition = (id % 3) * 50 + '% ' + Math.floor(id / 3) * 100 + '%'
}

export function roster() {
  const form = document.querySelector<HTMLFormElement>('#create')!
  const list = document.querySelector<HTMLElement>('#roster')!
  const dialog = document.querySelector('dialog')!
  const name = dialog.querySelector('input')!
  const earlier = dialog.querySelector<HTMLButtonElement>('#earlier')!
  const later = dialog.querySelector<HTMLButtonElement>('#later')!
  let group: ReturnType<typeof party>
  let selected: Member

  form.onsubmit = event => {
    event.preventDefault()
    const count = (event.submitter as HTMLButtonElement)?.value === '1' ? 1 : 6
    group = party(form.querySelector('input')!.valueAsNumber, count)
    form.hidden = true
    list.hidden = false
    draw()
  }

  function draw() {
    list.replaceChildren()
    for (const person of group.members) {
      const row = document.createElement('button')
      row.className = 'member'
      row.innerHTML = '<div class="face"></div><div><div class="label"></div><meter></meter></div>'
      portrait(row.querySelector('.face')!, person.id)
      row.querySelector('.label')!.textContent = person.name
      const bar = row.querySelector('meter')!
      bar.max = bar.value = person.hp
      bar.setAttribute('aria-label', person.hp + ' hit points')
      row.onclick = () => inspect(person)
      list.append(row)
    }
    if (group.members.length < 6) {
      const add = document.createElement('button')
      add.textContent = '+ Roll one'
      add.onclick = () => {
        group.recruit()
        draw()
      }
      list.append(add)
    }
  }

  function order() {
    const index = group.members.indexOf(selected)
    earlier.disabled = index === 0
    later.disabled = index === group.members.length - 1
    dialog.querySelector('#origin')!.textContent =
      `Seed ${group.seed} · Roll ${selected.id + 1} · Marching position ${index + 1}`
  }

  function results() {
    const log = dialog.querySelector('#results')!
    log.replaceChildren(...selected.checks.slice().reverse().map(event => {
      const line = document.createElement('div')
      line.textContent = `${event.skill} ${event.target}% · rolled ${String(event.roll).padStart(2, '0')} · ${event.outcome}`
      return line
    }))
    log.scrollTop = 0
  }

  function inspect(person: Member) {
    selected = person
    name.value = person.name
    portrait(dialog.querySelector('#portrait')!, person.id)
    order()
    dialog.querySelector('#vitals')!.textContent = `${person.hp} HP · ${person.power} PP`
    dialog.querySelector('#kit')!.textContent = person.kit.join(' · ')
    dialog.querySelector('tbody')!.innerHTML = person.stats.map(({ trait, faces, dropped, bonus, total }) => {
      const dice = faces.map((face, i) =>
        i === dropped ? `<s aria-label="Dropped ${face}">${face}</s>` : face
      )
      return `<tr><th>${trait}</th><td>${bonus ? bonus + ' + ' : ''}${dice.join(' ')}</td><td>${total}</td></tr>`
    }).join('')
    const skills = dialog.querySelector('#skills')!
    skills.replaceChildren()
    for (const skill of Object.keys(person.skills) as (keyof Member['skills'])[]) {
      const button = document.createElement('button')
      button.textContent = skill + ' ' + person.skills[skill] + '%'
      button.onclick = () => {
        group.testSkill(person, skill)
        results()
      }
      skills.append(button)
    }
    results()
    dialog.showModal()
  }

  function move(delta: -1 | 1) {
    group.move(selected, delta)
    order()
    draw()
  }
  earlier.onclick = () => move(-1)
  later.onclick = () => move(1)
  name.oninput = () => {
    if (name.value.trim()) {
      selected.name = name.value.trim()
      draw()
    }
  }
  dialog.querySelector<HTMLButtonElement>('#done')!.onclick = () => dialog.close()
  dialog.onclose = () => list.querySelectorAll('button')[group.members.indexOf(selected)].focus()
}
