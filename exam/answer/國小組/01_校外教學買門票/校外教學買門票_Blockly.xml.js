window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">學生人數</variable>
    <variable id="var_2">學生票價</variable>
    <variable id="var_3">老師人數</variable>
    <variable id="var_4">老師票價</variable>
    <variable id="var_5">免費人數</variable>
    <variable id="var_6">總金額</variable>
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
                <field name="VAR" id="var_2">學生票價</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_input_scratch" id="blk_input9">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set12">
                        <field name="VAR" id="var_3">老師人數</field>
                        <value name="VALUE">
                          <block type="javascript_data_input_get_scratch" id="blk_answer11"></block>
                        </value>
                        <next>
                          <block type="javascript_data_input_scratch" id="blk_input13">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd14">
                                <field name="TEXT"></field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set16">
                                <field name="VAR" id="var_4">老師票價</field>
                                <value name="VALUE">
                                  <block type="javascript_data_input_get_scratch" id="blk_answer15"></block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set17">
                                    <field name="VAR" id="var_5">免費人數</field>
                                    <value name="VALUE">
                                      <block type="math_round" id="blk_round18">
                                        <field name="OP">ROUNDDOWN</field>
                                        <value name="NUM">
                                          <shadow type="math_number" id="shd19">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith20">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd21">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get22">
                                                <field name="VAR" id="var_1">學生人數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd23">
                                                <field name="NUM">10</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set24">
                                        <field name="VAR" id="var_6">總金額</field>
                                        <value name="VALUE">
                                          <block type="math_arithmetic" id="blk_arith25">
                                            <field name="OP">ADD</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd26">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith27">
                                                <field name="OP">MULTIPLY</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd28">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith29">
                                                    <field name="OP">MINUS</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd30">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get31">
                                                        <field name="VAR" id="var_1">學生人數</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd32">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get33">
                                                        <field name="VAR" id="var_5">免費人數</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd34">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get35">
                                                    <field name="VAR" id="var_2">學生票價</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd36">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith37">
                                                <field name="OP">MULTIPLY</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd38">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get39">
                                                    <field name="VAR" id="var_3">老師人數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd40">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get41">
                                                    <field name="VAR" id="var_4">老師票價</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output" id="blk_output42">
                                            <value name="TEXT">
                                              <shadow type="text" id="shd43">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get44">
                                                <field name="VAR" id="var_6">總金額</field>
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
