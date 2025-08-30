
import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Seed venues
  const venues = [
    {
      id: 'maples_crossing',
      name: "Maple's Crossing",
      address: '12 South Hunt Road',
      city: 'Amesbury',
      state: 'MA',
      zipCode: '01913',
      description: 'State-of-the-art indoor and outdoor turf facilities with climate-controlled dome and professional amenities.',
      amenities: 'Indoor turf field, outdoor field, ample parking, restrooms, fitness area, food options',
      directions: 'Located off Route 495, Exit 54. Easily accessible from Northern Massachusetts and Southern New Hampshire.'
    },
    {
      id: 'st_thomas',
      name: 'St. Thomas Aquinas High School',
      address: '197 Dover Point Road',
      city: 'Dover',
      state: 'NH',
      zipCode: '03820',
      description: 'Multi-purpose turf stadium with professional athletic facilities and established lacrosse programs.',
      amenities: 'Turf stadium, athletic training staff, streaming capabilities, established lacrosse programs',
      directions: 'Located on Dover Point Road. Contact Athletic Director for specific directions and rental information.'
    },
    {
      id: 'kickoff_field',
      name: 'Season Kickoff Field',
      address: 'TBD',
      city: 'TBD',
      state: 'NH',
      description: 'Special venue for season opening games and tournaments.',
      amenities: 'Multiple fields, tournament setup',
      directions: 'Details will be provided closer to event date.'
    }
  ]

  for (const venue of venues) {
    await prisma.venue.upsert({
      where: { id: venue.id },
      update: venue,
      create: venue,
    })
  }

  // Seed teams
  const teams = [
    { name: 'Cocheco', description: 'Strong defensive play with aggressive offense' },
    { name: 'Free Agent', description: 'Dynamic roster of independent players' },
    { name: 'Marshwood', description: 'Balanced team with tactical precision' },
    { name: 'Noble', description: 'Fast-paced offensive powerhouse' }
  ]

  for (const team of teams) {
    await prisma.team.upsert({
      where: { name: team.name },
      update: team,
      create: team,
    })
  }

  // Load and seed schedule data from CSV files
  const scheduleFiles = [
    { file: 'pll_juniors_schedule.csv', isJamboree: false },
    { file: 'pll_juniors_jamboree_schedule.csv', isJamboree: true }
  ]

  for (const { file, isJamboree } of scheduleFiles) {
    const csvPath = path.join(process.cwd(), 'public', file)
    if (fs.existsSync(csvPath)) {
      const csvContent = fs.readFileSync(csvPath, 'utf-8')
      const lines = csvContent.split('\n').filter(line => line.trim())
      const headers = lines[0].split(',')
      
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',')
        if (values.length >= 11) {
          const gameData = {
            id: values[0],
            date: new Date(values[1]),
            startTime: values[2],
            endTime: values[3],
            field: values[4],
            venue: values[5] === 'st_thomas' ? 'St. Thomas High School' : 
                   values[5] === 'maples_crossing' ? "Maple's Crossing" :
                   values[5] === 'kickoff_field' ? 'Season Kickoff Field' : values[5],
            divisionId: values[6],
            ageGroup: values[7],
            gender: values[8],
            homeTeam: values[9],
            awayTeam: values[10],
            isJamboree: isJamboree
          }

          await prisma.game.upsert({
            where: { id: gameData.id },
            update: gameData,
            create: gameData,
          })
        }
      }
    }
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
