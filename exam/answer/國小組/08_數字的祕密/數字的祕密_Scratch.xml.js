window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">數字</variable>
    <variable type="other" id="var_2">位數</variable>
    <variable type="other" id="var_3">數字和</variable>
    <variable type="other" id="var_4">最大數字</variable>
    <variable type="other" id="var_5">個位數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">數字</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="variables_set_other" id="blk_set6">
                <field name="VAR" id="var_2" variabletype="other">位數</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">0</field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set8">
                    <field name="VAR" id="var_3" variabletype="other">數字和</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd9">
                        <field name="TEXT">0</field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set10">
                        <field name="VAR" id="var_4" variabletype="other">最大數字</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd11">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="controls_whileUntil_scratch" id="blk_while12">
                            <field name="MODE">WHILE</field>
                            <value name="BOOL">
                              <block type="logic_compare" id="blk_cmp13">
                                <field name="OP">GT</field>
                                <value name="A">
                                  <shadow type="text_noquotes" id="shd14">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get15">
                                    <field name="VAR" id="var_1" variabletype="other">數字</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="text_noquotes" id="shd16">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                            <statement name="DO">
                              <block type="variables_set_other" id="blk_set17">
                                <field name="VAR" id="var_5" variabletype="other">個位數</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd18">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="math_modulo" id="blk_mod19">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd20">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get21">
                                        <field name="VAR" id="var_1" variabletype="other">數字</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd22">
                                        <field name="NUM">10</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="math_change_other" id="blk_chg23">
                                    <field name="VAR" id="var_3" variabletype="other">數字和</field>
                                    <value name="DELTA">
                                      <shadow type="math_number" id="shd24">
                                        <field name="NUM">1</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get25">
                                        <field name="VAR" id="var_5" variabletype="other">個位數</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="controls_if_1_scratch" id="blk_if26">
                                        <value name="condition">
                                          <block type="logic_compare" id="blk_cmp27">
                                            <field name="OP">GT</field>
                                            <value name="A">
                                              <shadow type="text_noquotes" id="shd28">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get29">
                                                <field name="VAR" id="var_5" variabletype="other">個位數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="text_noquotes" id="shd30">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get31">
                                                <field name="VAR" id="var_4" variabletype="other">最大數字</field>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <statement name="statement_if">
                                          <block type="variables_set_other" id="blk_set32">
                                            <field name="VAR" id="var_4" variabletype="other">最大數字</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd33">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get34">
                                                <field name="VAR" id="var_5" variabletype="other">個位數</field>
                                              </block>
                                            </value>
                                          </block>
                                        </statement>
                                        <next>
                                          <block type="math_change_other" id="blk_chg35">
                                            <field name="VAR" id="var_2" variabletype="other">位數</field>
                                            <value name="DELTA">
                                              <shadow type="math_number" id="shd36">
                                                <field name="NUM">1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="variables_set_other" id="blk_set37">
                                                <field name="VAR" id="var_1" variabletype="other">數字</field>
                                                <value name="VALUE">
                                                  <shadow type="text_noquotes" id="shd38">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="math_round" id="blk_round39">
                                                    <field name="OP">ROUNDDOWN</field>
                                                    <value name="NUM">
                                                      <shadow type="math_number" id="shd40">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith41">
                                                        <field name="OP">DIVIDE</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd42">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get43">
                                                            <field name="VAR" id="var_1" variabletype="other">數字</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd44">
                                                            <field name="NUM">10</field>
                                                          </shadow>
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
                            </statement>
                            <next>
                              <block type="javascript_data_output_scratch" id="blk_output45">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd46">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get47">
                                    <field name="VAR" id="var_2" variabletype="other">位數</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output48">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd49">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get50">
                                        <field name="VAR" id="var_3" variabletype="other">數字和</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output_scratch" id="blk_output51">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd52">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get53">
                                            <field name="VAR" id="var_4" variabletype="other">最大數字</field>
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
