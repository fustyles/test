window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">男生人數</variable>
    <variable id="var_2">女生人數</variable>
    <variable id="var_3">甲</variable>
    <variable id="var_4">乙</variable>
    <variable id="var_5">餘數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">男生人數</field>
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
                <field name="VAR" id="var_2">女生人數</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_3">甲</field>
                    <value name="VALUE">
                      <block type="variables_get" id="blk_get10">
                        <field name="VAR" id="var_1">男生人數</field>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set11">
                        <field name="VAR" id="var_4">乙</field>
                        <value name="VALUE">
                          <block type="variables_get" id="blk_get12">
                            <field name="VAR" id="var_2">女生人數</field>
                          </block>
                        </value>
                        <next>
                          <block type="controls_whileUntil" id="blk_while13">
                            <field name="MODE">WHILE</field>
                            <value name="BOOL">
                              <block type="logic_compare" id="blk_cmp14">
                                <field name="OP">GT</field>
                                <value name="A">
                                  <block type="variables_get" id="blk_get15">
                                    <field name="VAR" id="var_4">乙</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <block type="math_number" id="blk_num16">
                                    <field name="NUM">0</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <statement name="DO">
                              <block type="variables_set_local" id="blk_set17">
                                <field name="VAR" id="var_5">餘數</field>
                                <value name="VALUE">
                                  <block type="math_modulo" id="blk_mod18">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get20">
                                        <field name="VAR" id="var_3">甲</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd21">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get22">
                                        <field name="VAR" id="var_4">乙</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set23">
                                    <field name="VAR" id="var_3">甲</field>
                                    <value name="VALUE">
                                      <block type="variables_get" id="blk_get24">
                                        <field name="VAR" id="var_4">乙</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set25">
                                        <field name="VAR" id="var_4">乙</field>
                                        <value name="VALUE">
                                          <block type="variables_get" id="blk_get26">
                                            <field name="VAR" id="var_5">餘數</field>
                                          </block>
                                        </value>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="javascript_data_output" id="blk_output27">
                                <value name="TEXT">
                                  <shadow type="text" id="shd28">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get29">
                                    <field name="VAR" id="var_3">甲</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output" id="blk_output30">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd31">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith32">
                                        <field name="OP">DIVIDE</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd33">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get34">
                                            <field name="VAR" id="var_1">男生人數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd35">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get36">
                                            <field name="VAR" id="var_3">甲</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output37">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd38">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith39">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd40">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get41">
                                                <field name="VAR" id="var_2">女生人數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd42">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get43">
                                                <field name="VAR" id="var_3">甲</field>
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
