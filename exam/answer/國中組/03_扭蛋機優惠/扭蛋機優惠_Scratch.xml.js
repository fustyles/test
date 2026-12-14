window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">零用錢</variable>
    <variable type="other" id="var_2">價錢</variable>
    <variable type="other" id="var_3">付費次數</variable>
    <variable type="other" id="var_4">免費次數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">零用錢</field>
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
                    <field name="VAR" id="var_2" variabletype="other">價錢</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set11">
                        <field name="VAR" id="var_3" variabletype="other">付費次數</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="math_round" id="blk_round13">
                            <field name="OP">ROUNDDOWN</field>
                            <value name="NUM">
                              <shadow type="math_number" id="shd14">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith15">
                                <field name="OP">DIVIDE</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd16">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get17">
                                    <field name="VAR" id="var_1" variabletype="other">零用錢</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd18">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get19">
                                    <field name="VAR" id="var_2" variabletype="other">價錢</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set20">
                            <field name="VAR" id="var_4" variabletype="other">免費次數</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd21">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="math_round" id="blk_round22">
                                <field name="OP">ROUNDDOWN</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd23">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith24">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd25">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get26">
                                        <field name="VAR" id="var_3" variabletype="other">付費次數</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd27">
                                        <field name="NUM">5</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output_scratch" id="blk_output28">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd29">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith30">
                                    <field name="OP">ADD</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd31">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get32">
                                        <field name="VAR" id="var_3" variabletype="other">付費次數</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd33">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get34">
                                        <field name="VAR" id="var_4" variabletype="other">免費次數</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output35">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd36">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="math_modulo" id="blk_mod37">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd38">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get39">
                                            <field name="VAR" id="var_1" variabletype="other">零用錢</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd40">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get41">
                                            <field name="VAR" id="var_2" variabletype="other">價錢</field>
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
</xml>
`;
