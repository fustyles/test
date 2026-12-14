window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">學生人數</variable>
    <variable type="other" id="var_2">學生票價</variable>
    <variable type="other" id="var_3">老師人數</variable>
    <variable type="other" id="var_4">老師票價</variable>
    <variable type="other" id="var_5">免費人數</variable>
    <variable type="other" id="var_6">總金額</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_1" variabletype="other">學生人數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_2" variabletype="other">學生票價</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="javascript_data_input_scratch" id="blk_input11">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT"></field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set14">
                            <field name="VAR" id="var_3" variabletype="other">老師人數</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="javascript_data_input_get_scratch" id="blk_answer13"></block>
                            </value>
                            <next>
                              <block type="javascript_data_input_scratch" id="blk_input16">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd17">
                                    <field name="TEXT"></field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set19">
                                    <field name="VAR" id="var_4" variabletype="other">老師票價</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd20">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="javascript_data_input_get_scratch" id="blk_answer18"></block>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set21">
                                        <field name="VAR" id="var_5" variabletype="other">免費人數</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd22">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="math_round" id="blk_round23">
                                            <field name="OP">ROUNDDOWN</field>
                                            <value name="NUM">
                                              <shadow type="math_number" id="shd24">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith25">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd26">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get27">
                                                    <field name="VAR" id="var_1" variabletype="other">學生人數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd28">
                                                    <field name="NUM">10</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set29">
                                            <field name="VAR" id="var_6" variabletype="other">總金額</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd30">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith31">
                                                <field name="OP">ADD</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd32">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith33">
                                                    <field name="OP">MULTIPLY</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd34">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith35">
                                                        <field name="OP">MINUS</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd36">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get37">
                                                            <field name="VAR" id="var_1" variabletype="other">學生人數</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd38">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get39">
                                                            <field name="VAR" id="var_5" variabletype="other">免費人數</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd40">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get41">
                                                        <field name="VAR" id="var_2" variabletype="other">學生票價</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd42">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith43">
                                                    <field name="OP">MULTIPLY</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd44">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get45">
                                                        <field name="VAR" id="var_3" variabletype="other">老師人數</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd46">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get47">
                                                        <field name="VAR" id="var_4" variabletype="other">老師票價</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output_scratch" id="blk_output48">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd49">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get50">
                                                    <field name="VAR" id="var_6" variabletype="other">總金額</field>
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
    </next>
  </block>
</xml>
`;
