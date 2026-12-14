window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">本數</variable>
    <variable type="other" id="var_2">每箱本數</variable>
    <variable type="other" id="var_3">每疊箱數</variable>
    <variable type="other" id="var_4">箱數</variable>
    <variable type="other" id="var_5">疊數</variable>
    <variable type="other" id="var_6">剩下本數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">本數</field>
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
                    <field name="VAR" id="var_2" variabletype="other">每箱本數</field>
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
                            <field name="VAR" id="var_3" variabletype="other">每疊箱數</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="javascript_data_input_get_scratch" id="blk_answer13"></block>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set16">
                                <field name="VAR" id="var_4" variabletype="other">箱數</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd17">
                                    <field name="TEXT">0</field>
                                  </shadow>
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
                                          <block type="variables_get_other" id="blk_get22">
                                            <field name="VAR" id="var_1" variabletype="other">本數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd23">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get24">
                                            <field name="VAR" id="var_2" variabletype="other">每箱本數</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set25">
                                    <field name="VAR" id="var_5" variabletype="other">疊數</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd26">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="math_round" id="blk_round27">
                                        <field name="OP">ROUNDDOWN</field>
                                        <value name="NUM">
                                          <shadow type="math_number" id="shd28">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith29">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd30">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get31">
                                                <field name="VAR" id="var_4" variabletype="other">箱數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd32">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get33">
                                                <field name="VAR" id="var_3" variabletype="other">每疊箱數</field>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set34">
                                        <field name="VAR" id="var_6" variabletype="other">剩下本數</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd35">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="math_modulo" id="blk_mod36">
                                            <value name="DIVIDEND">
                                              <shadow type="math_number" id="shd37">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get38">
                                                <field name="VAR" id="var_1" variabletype="other">本數</field>
                                              </block>
                                            </value>
                                            <value name="DIVISOR">
                                              <shadow type="math_number" id="shd39">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get40">
                                                <field name="VAR" id="var_2" variabletype="other">每箱本數</field>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output41">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd42">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get43">
                                                <field name="VAR" id="var_4" variabletype="other">箱數</field>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output_scratch" id="blk_output44">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd45">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get46">
                                                    <field name="VAR" id="var_5" variabletype="other">疊數</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output_scratch" id="blk_output47">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd48">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get49">
                                                        <field name="VAR" id="var_6" variabletype="other">剩下本數</field>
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
    </next>
  </block>
</xml>
`;
