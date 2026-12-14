window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">學生人數</variable>
    <variable id="var_2">座位數</variable>
    <variable id="var_3">每車學生數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">學生人數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="javascript_data_input_scratch" id="blk_input5">
            <value name="TEXT">
              <shadow type="text_noquotes" id="shd6">
                <field name="TEXT"></field>
              </shadow>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set8">
                <field name="VAR" id="var_2">座位數</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_3">每車學生數</field>
                    <value name="VALUE">
                      <block type="math_arithmetic" id="blk_arith10">
                        <field name="OP">MINUS</field>
                        <value name="A">
                          <shadow type="math_number" id="shd11">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get" id="blk_get12">
                            <field name="VAR" id="var_2">座位數</field>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="math_number" id="shd13">
                            <field name="NUM">1</field>
                          </shadow>
                        </value>
                      </block>
                    </value>
                    <next>
                      <block type="javascript_data_output" id="blk_output14">
                        <value name="TEXT">
                          <shadow type="text" id="shd15">
                            <field name="TEXT"></field>
                          </shadow>
                          <block type="math_round" id="blk_round16">
                            <field name="OP">ROUNDUP</field>
                            <value name="NUM">
                              <shadow type="math_number" id="shd17">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith18">
                                <field name="OP">DIVIDE</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd19">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get20">
                                    <field name="VAR" id="var_1">學生人數</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get22">
                                    <field name="VAR" id="var_3">每車學生數</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                          </block>
                        </value>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
