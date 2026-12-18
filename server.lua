-- Optional. app.js calls this with ctx.server(action, data)
exports('pcAction', function(src, pcId, action, data)
    if action == 'hello' then
        return { ok = true, msg = 'Hi ' .. GetPlayerName(src) .. '!' }
    end
end)
