window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">數字</variable>
    <variable id="var_2">位數</variable>
    <variable id="var_3">數字和</variable>
    <variable id="var_4">最大數字</variable>
    <variable id="var_5">個位數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">數字</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="variables_set_local" id="blk_set5">
            <field name="VAR" id="var_2">位數</field>
            <value name="VALUE">
              <block type="math_number" id="blk_num6">
                <field name="NUM">0</field>
              </block>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set7">
                <field name="VAR" id="var_3">數字和</field>
                <value name="VALUE">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_4">最大數字</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                    <next>
                      <block type="controls_whileUntil" id="blk_while11">
                        <field name="MODE">WHILE</field>
                        <value name="BOOL">
                          <block type="logic_compare" id="blk_cmp12">
                            <field name="OP">GT</field>
                            <value name="A">
                              <block type="variables_get" id="blk_get13">
                                <field name="VAR" id="var_1">數字</field>
                              </block>
                            </value>
                            <value name="B">
                              <block type="math_number" id="blk_num14">
                                <field name="NUM">0</field>
                              </block>
                            </value>
                          </block>
                        </value>
                        <statement name="DO">
                          <block type="variables_set_local" id="blk_set15">
                            <field name="VAR" id="var_5">個位數</field>
                            <value name="VALUE">
                              <block type="math_modulo" id="blk_mod16">
                                <value name="DIVIDEND">
                                  <shadow type="math_number" id="shd17">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get18">
                                    <field name="VAR" id="var_1">數字</field>
                                  </block>
                                </value>
                                <value name="DIVISOR">
                                  <shadow type="math_number" id="shd19">
                                    <field name="NUM">10</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="math_change" id="blk_chg20">
                                <field name="VAR" id="var_3">數字和</field>
                                <value name="DELTA">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">1</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get22">
                                    <field name="VAR" id="var_5">個位數</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="controls_if" id="blk_if23">
                                    <value name="IF0">
                                      <block type="logic_compare" id="blk_cmp24">
                                        <field name="OP">GT</field>
                                        <value name="A">
                                          <block type="variables_get" id="blk_get25">
                                            <field name="VAR" id="var_5">個位數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <block type="variables_get" id="blk_get26">
                                            <field name="VAR" id="var_4">最大數字</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO0">
                                      <block type="variables_set_local" id="blk_set27">
                                        <field name="VAR" id="var_4">最大數字</field>
                                        <value name="VALUE">
                                          <block type="variables_get" id="blk_get28">
                                            <field name="VAR" id="var_5">個位數</field>
                                          </block>
                                        </value>
                                      </block>
                                    </statement>
                                    <next>
                                      <block type="math_change" id="blk_chg29">
                                        <field name="VAR" id="var_2">位數</field>
                                        <value name="DELTA">
                                          <shadow type="math_number" id="shd30">
                                            <field name="NUM">1</field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="variables_set_local" id="blk_set31">
                                            <field name="VAR" id="var_1">數字</field>
                                            <value name="VALUE">
                                              <block type="math_round" id="blk_round32">
                                                <field name="OP">ROUNDDOWN</field>
                                                <value name="NUM">
                                                  <shadow type="math_number" id="shd33">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith34">
                                                    <field name="OP">DIVIDE</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd35">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get36">
                                                        <field name="VAR" id="var_1">數字</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd37">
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
                          <block type="javascript_data_output" id="blk_output38">
                            <value name="TEXT">
                              <shadow type="text" id="shd39">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="variables_get" id="blk_get40">
                                <field name="VAR" id="var_2">位數</field>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output" id="blk_output41">
                                <value name="TEXT">
                                  <shadow type="text" id="shd42">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get43">
                                    <field name="VAR" id="var_3">數字和</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output" id="blk_output44">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd45">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get46">
                                        <field name="VAR" id="var_4">最大數字</field>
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
