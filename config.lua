App = {
    id = 'my_app',                  -- unique: small letters, numbers, _
    name = 'My App',
    desc = 'Shown in the App Store.',
    author = 'You',

    icon = 'M',                     -- shown when there is no picture
    color = '#8b5cf6',
    pic = 'icon.svg',               -- in html/, or one per OS: { facade = '', fruit = '', penguix = '' }
    window = { w = 36, h = 24 },    -- size in rem

    price = 0,
    os = 'all',                     -- or { 'facade', 'fruit', 'penguix' }
    category = 'Apps',
    ramMb = 100,
    sizeGb = 0.1,
    dataMb = 0,                     -- internet used per hour while open, 0 = works offline

    arcadium = false,               -- true = sold in Arcadium as a game
    -- modes = { 'single' },        -- Arcadium games: 'single' and / or 'online'
}
