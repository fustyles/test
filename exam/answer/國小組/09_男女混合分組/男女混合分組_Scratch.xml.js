window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">男生人數</variable>
    <variable type="other" id="var_2">女生人數</variable>
    <variable type="other" id="var_3">甲</variable>
    <variable type="other" id="var_4">乙</variable>
    <variable type="other" id="var_5">餘數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">男生人數</field>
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
                    <field name="VAR" id="var_2" variabletype="other">女生人數</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set11">
                        <field name="VAR" id="var_3" variabletype="other">甲</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="variables_get_other" id="blk_get13">
                            <field name="VAR" id="var_1" variabletype="other">男生人數</field>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set14">
                            <field name="VAR" id="var_4" variabletype="other">乙</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get16">
                                <field name="VAR" id="var_2" variabletype="other">女生人數</field>
                              </block>
                            </value>
                            <next>
                              <block type="controls_whileUntil_scratch" id="blk_while17">
                                <field name="MODE">WHILE</field>
                                <value name="BOOL">
                                  <block type="logic_compare" id="blk_cmp18">
                                    <field name="OP">GT</field>
                                    <value name="A">
                                      <shadow type="text_noquotes" id="shd19">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get20">
                                        <field name="VAR" id="var_4" variabletype="other">乙</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="text_noquotes" id="shd21">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="variables_set_other" id="blk_set22">
                                    <field name="VAR" id="var_5" variabletype="other">餘數</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd23">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="math_modulo" id="blk_mod24">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd25">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get26">
                                            <field name="VAR" id="var_3" variabletype="other">甲</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd27">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get28">
                                            <field name="VAR" id="var_4" variabletype="other">乙</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set29">
                                        <field name="VAR" id="var_3" variabletype="other">甲</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd30">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get31">
                                            <field name="VAR" id="var_4" variabletype="other">乙</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set32">
                                            <field name="VAR" id="var_4" variabletype="other">乙</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd33">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get34">
                                                <field name="VAR" id="var_5" variabletype="other">餘數</field>
                                              </block>
                                            </value>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </statement>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output35">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd36">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get37">
                                        <field name="VAR" id="var_3" variabletype="other">甲</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output_scratch" id="blk_output38">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd39">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith40">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd41">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get42">
                                                <field name="VAR" id="var_1" variabletype="other">男生人數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd43">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get44">
                                                <field name="VAR" id="var_3" variabletype="other">甲</field>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output45">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd46">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith47">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd48">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get49">
                                                    <field name="VAR" id="var_2" variabletype="other">女生人數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd50">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get51">
                                                    <field name="VAR" id="var_3" variabletype="other">甲</field>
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
    </next>
  </block>
</xml>
`;
