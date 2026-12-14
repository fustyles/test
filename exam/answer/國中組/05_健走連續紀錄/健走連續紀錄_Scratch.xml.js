window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">天數</variable>
    <variable type="other" id="var_2">連續達標</variable>
    <variable type="other" id="var_3">最長達標</variable>
    <variable type="other" id="var_4">連續進步</variable>
    <variable type="other" id="var_5">最長進步</variable>
    <variable type="other" id="var_6">前一天</variable>
    <variable type="other" id="var_7">步數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">天數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="variables_set_other" id="blk_set6">
                <field name="VAR" id="var_2" variabletype="other">連續達標</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">0</field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set8">
                    <field name="VAR" id="var_3" variabletype="other">最長達標</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd9">
                        <field name="TEXT">0</field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set10">
                        <field name="VAR" id="var_4" variabletype="other">連續進步</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd11">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set12">
                            <field name="VAR" id="var_5" variabletype="other">最長進步</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd13">
                                <field name="TEXT">0</field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set14">
                                <field name="VAR" id="var_6" variabletype="other">前一天</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd15">
                                    <field name="TEXT">100000</field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="controls_repeat_ext_scratch" id="blk_rep16">
                                    <value name="TIMES">
                                      <shadow type="math_number" id="shd17">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get18">
                                        <field name="VAR" id="var_1" variabletype="other">天數</field>
                                      </block>
                                    </value>
                                    <statement name="DO">
                                      <block type="javascript_data_input_scratch" id="blk_input19">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd20">
                                            <field name="TEXT"></field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set22">
                                            <field name="VAR" id="var_7" variabletype="other">步數</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd23">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="javascript_data_input_get_scratch" id="blk_answer21"></block>
                                            </value>
                                            <next>
                                              <block type="controls_if_2_scratch" id="blk_if24">
                                                <value name="condition">
                                                  <block type="logic_compare" id="blk_cmp25">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd26">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get27">
                                                        <field name="VAR" id="var_7" variabletype="other">步數</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd28">
                                                        <field name="TEXT">8000</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="statement_if">
                                                  <block type="math_change_other" id="blk_chg29">
                                                    <field name="VAR" id="var_2" variabletype="other">連續達標</field>
                                                    <value name="DELTA">
                                                      <shadow type="math_number" id="shd30">
                                                        <field name="NUM">1</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </statement>
                                                <statement name="statement_else">
                                                  <block type="variables_set_other" id="blk_set31">
                                                    <field name="VAR" id="var_2" variabletype="other">連續達標</field>
                                                    <value name="VALUE">
                                                      <shadow type="text_noquotes" id="shd32">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="controls_if_1_scratch" id="blk_if33">
                                                    <value name="condition">
                                                      <block type="logic_compare" id="blk_cmp34">
                                                        <field name="OP">GT</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd35">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get36">
                                                            <field name="VAR" id="var_2" variabletype="other">連續達標</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd37">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get38">
                                                            <field name="VAR" id="var_3" variabletype="other">最長達標</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="statement_if">
                                                      <block type="variables_set_other" id="blk_set39">
                                                        <field name="VAR" id="var_3" variabletype="other">最長達標</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd40">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get41">
                                                            <field name="VAR" id="var_2" variabletype="other">連續達標</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                    <next>
                                                      <block type="controls_if_2_scratch" id="blk_if42">
                                                        <value name="condition">
                                                          <block type="logic_compare" id="blk_cmp43">
                                                            <field name="OP">GT</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd44">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get45">
                                                                <field name="VAR" id="var_7" variabletype="other">步數</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd46">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get47">
                                                                <field name="VAR" id="var_6" variabletype="other">前一天</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="statement_if">
                                                          <block type="math_change_other" id="blk_chg48">
                                                            <field name="VAR" id="var_4" variabletype="other">連續進步</field>
                                                            <value name="DELTA">
                                                              <shadow type="math_number" id="shd49">
                                                                <field name="NUM">1</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                        <statement name="statement_else">
                                                          <block type="variables_set_other" id="blk_set50">
                                                            <field name="VAR" id="var_4" variabletype="other">連續進步</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd51">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                        <next>
                                                          <block type="controls_if_1_scratch" id="blk_if52">
                                                            <value name="condition">
                                                              <block type="logic_compare" id="blk_cmp53">
                                                                <field name="OP">GT</field>
                                                                <value name="A">
                                                                  <shadow type="text_noquotes" id="shd54">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get55">
                                                                    <field name="VAR" id="var_4" variabletype="other">連續進步</field>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <shadow type="text_noquotes" id="shd56">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get57">
                                                                    <field name="VAR" id="var_5" variabletype="other">最長進步</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <statement name="statement_if">
                                                              <block type="variables_set_other" id="blk_set58">
                                                                <field name="VAR" id="var_5" variabletype="other">最長進步</field>
                                                                <value name="VALUE">
                                                                  <shadow type="text_noquotes" id="shd59">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get60">
                                                                    <field name="VAR" id="var_4" variabletype="other">連續進步</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </statement>
                                                            <next>
                                                              <block type="variables_set_other" id="blk_set61">
                                                                <field name="VAR" id="var_6" variabletype="other">前一天</field>
                                                                <value name="VALUE">
                                                                  <shadow type="text_noquotes" id="shd62">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get63">
                                                                    <field name="VAR" id="var_7" variabletype="other">步數</field>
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
                                    </statement>
                                    <next>
                                      <block type="javascript_data_output_scratch" id="blk_output64">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd65">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get66">
                                            <field name="VAR" id="var_3" variabletype="other">最長達標</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output67">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd68">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get69">
                                                <field name="VAR" id="var_5" variabletype="other">最長進步</field>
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
