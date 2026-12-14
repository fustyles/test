window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">人數</variable>
    <variable type="other" id="var_2">第一名分數</variable>
    <variable type="other" id="var_3">第一名座號</variable>
    <variable type="other" id="var_4">第二名分數</variable>
    <variable type="other" id="var_5">第二名座號</variable>
    <variable type="other" id="var_6">座號</variable>
    <variable type="other" id="var_7">上次成績</variable>
    <variable type="other" id="var_8">這次成績</variable>
    <variable type="other" id="var_9">進步分數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">人數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="variables_set_other" id="blk_set6">
                <field name="VAR" id="var_2" variabletype="other">第一名分數</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">-999</field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set8">
                    <field name="VAR" id="var_3" variabletype="other">第一名座號</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd9">
                        <field name="TEXT">0</field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set10">
                        <field name="VAR" id="var_4" variabletype="other">第二名分數</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd11">
                            <field name="TEXT">-999</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set12">
                            <field name="VAR" id="var_5" variabletype="other">第二名座號</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd13">
                                <field name="TEXT">0</field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set14">
                                <field name="VAR" id="var_6" variabletype="other">座號</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd15">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="controls_repeat_ext_scratch" id="blk_rep16">
                                    <value name="TIMES">
                                      <shadow type="math_number" id="shd17">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get18">
                                        <field name="VAR" id="var_1" variabletype="other">人數</field>
                                      </block>
                                    </value>
                                    <statement name="DO">
                                      <block type="math_change_other" id="blk_chg19">
                                        <field name="VAR" id="var_6" variabletype="other">座號</field>
                                        <value name="DELTA">
                                          <shadow type="math_number" id="shd20">
                                            <field name="NUM">1</field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="javascript_data_input_scratch" id="blk_input21">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd22">
                                                <field name="TEXT"></field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="variables_set_other" id="blk_set24">
                                                <field name="VAR" id="var_7" variabletype="other">上次成績</field>
                                                <value name="VALUE">
                                                  <shadow type="text_noquotes" id="shd25">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="javascript_data_input_get_scratch" id="blk_answer23"></block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_input_scratch" id="blk_input26">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd27">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_other" id="blk_set29">
                                                        <field name="VAR" id="var_8" variabletype="other">這次成績</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd30">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="javascript_data_input_get_scratch" id="blk_answer28"></block>
                                                        </value>
                                                        <next>
                                                          <block type="variables_set_other" id="blk_set31">
                                                            <field name="VAR" id="var_9" variabletype="other">進步分數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd32">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="math_arithmetic" id="blk_arith33">
                                                                <field name="OP">MINUS</field>
                                                                <value name="A">
                                                                  <shadow type="math_number" id="shd34">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get35">
                                                                    <field name="VAR" id="var_8" variabletype="other">這次成績</field>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <shadow type="math_number" id="shd36">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get37">
                                                                    <field name="VAR" id="var_7" variabletype="other">上次成績</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <next>
                                                              <block type="controls_if_2_scratch" id="blk_if38">
                                                                <value name="condition">
                                                                  <block type="logic_compare" id="blk_cmp39">
                                                                    <field name="OP">GT</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd40">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get41">
                                                                        <field name="VAR" id="var_9" variabletype="other">進步分數</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd42">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get43">
                                                                        <field name="VAR" id="var_2" variabletype="other">第一名分數</field>
                                                                      </block>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <statement name="statement_if">
                                                                  <block type="variables_set_other" id="blk_set44">
                                                                    <field name="VAR" id="var_4" variabletype="other">第二名分數</field>
                                                                    <value name="VALUE">
                                                                      <shadow type="text_noquotes" id="shd45">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get46">
                                                                        <field name="VAR" id="var_2" variabletype="other">第一名分數</field>
                                                                      </block>
                                                                    </value>
                                                                    <next>
                                                                      <block type="variables_set_other" id="blk_set47">
                                                                        <field name="VAR" id="var_5" variabletype="other">第二名座號</field>
                                                                        <value name="VALUE">
                                                                          <shadow type="text_noquotes" id="shd48">
                                                                            <field name="TEXT">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get49">
                                                                            <field name="VAR" id="var_3" variabletype="other">第一名座號</field>
                                                                          </block>
                                                                        </value>
                                                                        <next>
                                                                          <block type="variables_set_other" id="blk_set50">
                                                                            <field name="VAR" id="var_2" variabletype="other">第一名分數</field>
                                                                            <value name="VALUE">
                                                                              <shadow type="text_noquotes" id="shd51">
                                                                                <field name="TEXT">0</field>
                                                                              </shadow>
                                                                              <block type="variables_get_other" id="blk_get52">
                                                                                <field name="VAR" id="var_9" variabletype="other">進步分數</field>
                                                                              </block>
                                                                            </value>
                                                                            <next>
                                                                              <block type="variables_set_other" id="blk_set53">
                                                                                <field name="VAR" id="var_3" variabletype="other">第一名座號</field>
                                                                                <value name="VALUE">
                                                                                  <shadow type="text_noquotes" id="shd54">
                                                                                    <field name="TEXT">0</field>
                                                                                  </shadow>
                                                                                  <block type="variables_get_other" id="blk_get55">
                                                                                    <field name="VAR" id="var_6" variabletype="other">座號</field>
                                                                                  </block>
                                                                                </value>
                                                                              </block>
                                                                            </next>
                                                                          </block>
                                                                        </next>
                                                                      </block>
                                                                    </next>
                                                                  </block>
                                                                </statement>
                                                                <statement name="statement_else">
                                                                  <block type="controls_if_1_scratch" id="blk_if56">
                                                                    <value name="condition">
                                                                      <block type="logic_compare" id="blk_cmp57">
                                                                        <field name="OP">GT</field>
                                                                        <value name="A">
                                                                          <shadow type="text_noquotes" id="shd58">
                                                                            <field name="TEXT">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get59">
                                                                            <field name="VAR" id="var_9" variabletype="other">進步分數</field>
                                                                          </block>
                                                                        </value>
                                                                        <value name="B">
                                                                          <shadow type="text_noquotes" id="shd60">
                                                                            <field name="TEXT">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get61">
                                                                            <field name="VAR" id="var_4" variabletype="other">第二名分數</field>
                                                                          </block>
                                                                        </value>
                                                                      </block>
                                                                    </value>
                                                                    <statement name="statement_if">
                                                                      <block type="variables_set_other" id="blk_set62">
                                                                        <field name="VAR" id="var_4" variabletype="other">第二名分數</field>
                                                                        <value name="VALUE">
                                                                          <shadow type="text_noquotes" id="shd63">
                                                                            <field name="TEXT">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get64">
                                                                            <field name="VAR" id="var_9" variabletype="other">進步分數</field>
                                                                          </block>
                                                                        </value>
                                                                        <next>
                                                                          <block type="variables_set_other" id="blk_set65">
                                                                            <field name="VAR" id="var_5" variabletype="other">第二名座號</field>
                                                                            <value name="VALUE">
                                                                              <shadow type="text_noquotes" id="shd66">
                                                                                <field name="TEXT">0</field>
                                                                              </shadow>
                                                                              <block type="variables_get_other" id="blk_get67">
                                                                                <field name="VAR" id="var_6" variabletype="other">座號</field>
                                                                              </block>
                                                                            </value>
                                                                          </block>
                                                                        </next>
                                                                      </block>
                                                                    </statement>
                                                                  </block>
                                                                </statement>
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
                                      <block type="javascript_data_output_scratch" id="blk_output68">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd69">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get70">
                                            <field name="VAR" id="var_3" variabletype="other">第一名座號</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output71">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd72">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get73">
                                                <field name="VAR" id="var_5" variabletype="other">第二名座號</field>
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
